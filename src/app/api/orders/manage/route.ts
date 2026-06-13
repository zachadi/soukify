import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";

const createSchema = z.object({
  storeId: z.string(),
  fullName: z.string().min(2),
  phone: z.string().min(9),
  city: z.string().min(2),
  address: z.string().min(5),
  quantity: z.number().int().min(1).default(1),
  note: z.string().optional(),
  status: z.enum(["NOUVEAU", "CONFIRME", "LIVRE", "ANNULE"]).default("NOUVEAU"),
});

// Seller manually creates an order
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });

  const body = await req.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides.", details: parsed.error.flatten() }, { status: 400 });
  }

  const store = await prisma.store.findUnique({ where: { id: parsed.data.storeId } });
  if (!store || store.userId !== session.user.id) {
    return NextResponse.json({ error: "Boutique introuvable." }, { status: 404 });
  }

  const order = await prisma.order.create({ data: parsed.data });
  return NextResponse.json(order, { status: 201 });
}
