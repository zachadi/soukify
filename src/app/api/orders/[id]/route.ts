import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";

const updateSchema = z.object({
  fullName: z.string().min(2).optional(),
  phone: z.string().min(9).optional(),
  city: z.string().min(2).optional(),
  address: z.string().min(5).optional(),
  quantity: z.number().int().min(1).optional(),
  note: z.string().optional(),
  status: z.enum(["NOUVEAU", "CONFIRME", "LIVRE", "ANNULE"]).optional(),
});

async function getOwnedOrder(id: string, userId: string) {
  const order = await prisma.order.findUnique({
    where: { id },
    include: { store: true },
  });
  if (!order || order.store.userId !== userId) return null;
  return order;
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });

  const { id } = await params;
  const order = await getOwnedOrder(id, session.user.id);
  if (!order) return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });

  const body = await req.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Données invalides." }, { status: 400 });

  const updated = await prisma.order.update({
    where: { id },
    data: parsed.data,
  });
  return NextResponse.json(updated);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });

  const { id } = await params;
  const order = await getOwnedOrder(id, session.user.id);
  if (!order) return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });

  await prisma.order.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
