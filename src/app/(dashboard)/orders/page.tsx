import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { OrdersClient } from "./OrdersClient";

export default async function OrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ store?: string }>;
}) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const { store: storeFilter } = await searchParams;

  const stores = await prisma.store.findMany({
    where: { userId: session.user.id },
    select: { id: true, name: true },
    orderBy: { createdAt: "desc" },
  });

  const orders = await prisma.order.findMany({
    where: {
      store: { userId: session.user.id },
      ...(storeFilter ? { storeId: storeFilter } : {}),
    },
    include: { store: { select: { id: true, name: true, slug: true } } },
    orderBy: { createdAt: "desc" },
  });

  return (
    <OrdersClient
      initialOrders={orders as never}
      stores={stores}
      storeFilter={storeFilter}
    />
  );
}
