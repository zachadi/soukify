import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ORDER_STATUS_LABELS, formatPrice } from "@/lib/utils";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const stores = await prisma.store.findMany({
    where: { userId: session.user.id },
    include: { _count: { select: { orders: true } } },
    orderBy: { createdAt: "desc" },
  });

  const totalOrders = stores.reduce((sum, s) => sum + s._count.orders, 0);

  const recentOrders = await prisma.order.findMany({
    where: { store: { userId: session.user.id } },
    include: { store: { select: { name: true, slug: true } } },
    orderBy: { createdAt: "desc" },
    take: 6,
  });

  const deliveredCount = await prisma.order.count({
    where: { store: { userId: session.user.id }, status: "LIVRE" },
  });

  return (
    <div className="p-4 sm:p-8 max-w-5xl mx-auto">
      {/* Welcome */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-xl sm:text-2xl font-bold" style={{ color: "var(--text)" }}>
          Bonjour, {session.user.name?.split(" ")[0]} 👋
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
          Vue d&apos;ensemble de toutes tes boutiques
        </p>
      </div>

      {/* Global stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
        {[
          { label: "Boutiques",   value: stores.length,  color: "var(--text)",    icon: "🛍️" },
          { label: "Commandes",   value: totalOrders,    color: "var(--text)",    icon: "📦" },
          { label: "Livrées",     value: deliveredCount, color: "var(--green)",   icon: "✅" },
          { label: "En attente",  value: totalOrders - deliveredCount, color: "var(--orange)", icon: "⏳" },
        ].map((s) => (
          <div key={s.label} className="card p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{s.icon}</span>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>{s.label}</p>
            </div>
            <p className="text-2xl font-extrabold" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Stores quick access */}
      <div className="mb-6 sm:mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold" style={{ color: "var(--text)" }}>Mes boutiques</h2>
          <Link href="/stores" className="text-sm font-medium hover:underline" style={{ color: "var(--orange)" }}>
            Gérer tout →
          </Link>
        </div>

        {stores.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-4xl mb-3">🛍️</p>
            <p className="font-bold mb-1" style={{ color: "var(--text)" }}>Aucune boutique</p>
            <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>Crée ta première boutique en 5 minutes</p>
            <Link href="/stores/new" className="btn-primary inline-block text-sm py-2 px-5">
              Créer une boutique →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {stores.map((store) => (
              <div key={store.id} className="card p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "color-mix(in srgb, var(--orange) 15%, transparent)" }}>
                  <span className="text-lg">🛍️</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate" style={{ color: "var(--text)" }}>{store.name}</p>
                  <p className="text-xs font-mono truncate" style={{ color: "var(--text-faint)" }}>/{store.slug}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-bold text-sm" style={{ color: "var(--text)" }}>{store._count.orders}</p>
                  <p className="text-xs" style={{ color: "var(--text-faint)" }}>ordres</p>
                </div>
              </div>
            ))}
            <Link href="/stores/new"
              className="card p-4 flex items-center gap-3 transition-all hover:shadow-md"
              style={{ border: "2px dashed var(--border)" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "color-mix(in srgb, var(--border) 40%, transparent)" }}>
                <span className="text-lg">+</span>
              </div>
              <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>Nouvelle boutique</p>
            </Link>
          </div>
        )}
      </div>

      {/* Recent orders across all stores */}
      {recentOrders.length > 0 && (
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between p-4 sm:p-5"
            style={{ borderBottom: "1px solid var(--border)" }}>
            <h2 className="font-bold" style={{ color: "var(--text)" }}>Dernières commandes</h2>
            <Link href="/orders" className="text-sm font-medium hover:underline" style={{ color: "var(--orange)" }}>
              Voir tout →
            </Link>
          </div>
          <div className="divide-y" style={{ borderColor: "var(--border)" }}>
            {recentOrders.map((order: { id: string; fullName: string; phone: string; city: string; status: string; createdAt: Date; store: { name: string; slug: string } }) => (
              <div key={order.id} className="flex items-center justify-between p-4 sm:p-5">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate" style={{ color: "var(--text)" }}>{order.fullName}</p>
                  <p className="text-xs mt-0.5 truncate" style={{ color: "var(--text-faint)" }}>
                    {order.phone} · {order.city} · <span style={{ color: "var(--orange)" }}>{order.store.name}</span>
                  </p>
                </div>
                <div className="text-right flex-shrink-0 ml-3">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${ORDER_STATUS_LABELS[order.status]?.color}`}>
                    {ORDER_STATUS_LABELS[order.status]?.label}
                  </span>
                  <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>
                    {new Date(order.createdAt).toLocaleDateString("fr-MA")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
