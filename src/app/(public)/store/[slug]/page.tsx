import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/renderer/BlockRenderer";

export default async function StorePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const store = await prisma.store.findUnique({
    where: { slug },
    include: { product: true },
  });

  if (!store || !store.product) return notFound();

  return (
    <main className="bg-[#FAFAF9] min-h-screen">
      {store.product.pageConfig ? (
        <BlockRenderer
          pageConfig={store.product.pageConfig as never}
          storeId={store.id}
        />
      ) : (
        <div className="max-w-md mx-auto p-4">
          <div className="bg-white p-6 rounded-2xl">
            <h1 className="text-2xl font-bold text-slate-800">{store.product.name}</h1>
            <p className="text-3xl font-extrabold text-orange-500 mt-2">
              {store.product.price.toLocaleString("fr-MA")} MAD
            </p>
            <p className="text-slate-600 mt-4">{store.product.description}</p>
          </div>
        </div>
      )}
      <footer className="text-center py-6 text-xs text-slate-400">
        Propulsé par{" "}
        <a href="/" className="text-orange-500 font-semibold">Soukify</a>
      </footer>
    </main>
  );
}
