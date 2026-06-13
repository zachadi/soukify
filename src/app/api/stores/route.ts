import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { generateStoreId } from "@/lib/utils";
import { z } from "zod";

const storeSchema = z.object({
  name: z.string().min(2),
  product: z.object({
    name: z.string().min(2),
    description: z.string().min(2),
    price: z.number().positive(),
    images: z.array(z.string()).default([]),
    pageConfig: z.any().optional(),
  }),
});

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });

  const stores = await prisma.store.findMany({
    where: { userId: session.user.id },
    include: {
      product: true,
      _count: { select: { orders: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(stores);
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = storeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Données invalides.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    // Generate unique slug
    let slug = generateStoreId(8);
    while (await prisma.store.findUnique({ where: { slug } })) {
      slug = generateStoreId(8);
    }

    const store = await prisma.store.create({
      data: {
        name: parsed.data.name,
        slug,
        userId: session.user.id,
        product: {
          create: {
            name: parsed.data.product.name,
            description: parsed.data.product.description,
            price: parsed.data.product.price,
            images: parsed.data.product.images,
            pageConfig: parsed.data.product.pageConfig ?? null,
          },
        },
      },
      include: { product: true },
    });

    return NextResponse.json(store, { status: 201 });
  } catch (err) {
    console.error("Store creation error:", err);
    return NextResponse.json({ error: "Erreur serveur.", detail: String(err) }, { status: 500 });
  }
}
