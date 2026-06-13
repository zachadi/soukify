import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";

const updateSchema = z.object({
  name: z.string().min(2).optional(),
  product: z.object({
    name: z.string().min(2).optional(),
    description: z.string().min(2).optional(),
    price: z.number().positive().optional(),
    images: z.array(z.string()).optional(),
  }).optional(),
});

async function getOwnedStore(id: string, userId: string) {
  const store = await prisma.store.findUnique({ where: { id } });
  if (!store || store.userId !== userId) return null;
  return store;
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });

  const { id } = await params;
  const store = await prisma.store.findUnique({
    where: { id },
    include: { product: true, _count: { select: { orders: true } } },
  });

  if (!store || store.userId !== session.user.id) {
    return NextResponse.json({ error: "Boutique introuvable." }, { status: 404 });
  }
  return NextResponse.json(store);
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });

  const { id } = await params;
  const store = await getOwnedStore(id, session.user.id);
  if (!store) return NextResponse.json({ error: "Boutique introuvable." }, { status: 404 });

  const body = await req.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Données invalides." }, { status: 400 });

  const updated = await prisma.store.update({
    where: { id },
    data: {
      ...(parsed.data.name && { name: parsed.data.name }),
      ...(parsed.data.product && {
        product: {
          update: {
            ...(parsed.data.product.name && { name: parsed.data.product.name }),
            ...(parsed.data.product.description && { description: parsed.data.product.description }),
            ...(parsed.data.product.price && { price: parsed.data.product.price }),
            ...(parsed.data.product.images && { images: parsed.data.product.images }),
          },
        },
      }),
    },
    include: { product: true },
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
  const store = await getOwnedStore(id, session.user.id);
  if (!store) return NextResponse.json({ error: "Boutique introuvable." }, { status: 404 });

  await prisma.store.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
