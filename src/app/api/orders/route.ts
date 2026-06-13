import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";

const orderSchema = z.object({
  storeId: z.string(),
  fullName: z.string().min(2),
  phone: z.string().min(9),
  city: z.string().min(2),
  address: z.string().min(5),
  quantity: z.number().int().min(1).default(1),
  note: z.string().optional(),
});

// Public — buyer submits order from store page
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = orderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Données invalides.", details: parsed.error.flatten() }, { status: 400 });
    }
    const store = await prisma.store.findUnique({ where: { id: parsed.data.storeId } });
    if (!store) return NextResponse.json({ error: "Boutique introuvable." }, { status: 404 });

    const order = await prisma.order.create({ data: parsed.data });
    return NextResponse.json(order, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}
