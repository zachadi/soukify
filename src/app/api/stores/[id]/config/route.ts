import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Non autorisé." }, { status: 401 });

  const { id } = await params;

  const store = await prisma.store.findUnique({ where: { id } });
  if (!store || store.userId !== session.user.id) {
    return NextResponse.json({ error: "Boutique introuvable." }, { status: 404 });
  }

  const { pageConfig } = await req.json();
  const updated = await prisma.product.update({
    where: { storeId: id },
    data: { pageConfig },
  });
  return NextResponse.json(updated);
}
