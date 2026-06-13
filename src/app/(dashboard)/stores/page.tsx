"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { formatPrice, ORDER_STATUS_LABELS } from "@/lib/utils";

interface Store {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
  product: { name: string; price: number; images: string[] } | null;
  _count: { orders: number };
}

function StoreCard({ store, onDelete }: { store: Store; onDelete: (id: string) => void }) {
  const [deleting, setDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    await fetch(`/api/stores/${store.id}`, { method: "DELETE" });
    onDelete(store.id);
  }

  return (
    <div className="card overflow-hidden flex flex-col">
      {/* Product image or placeholder */}
      <div className="w-full aspect-video relative overflow-hidden"
        style={{ backgroundColor: "color-mix(in srgb, var(--orange) 10%, transparent)" }}>
        {store.product?.images?.[0] ? (
          <img src={store.product.images[0]} alt={store.product.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-5xl">🛍️</span>
          </div>
        )}

        {/* Status badge */}
        <div className="absolute top-3 right-3">
          <span className="text-xs px-2.5 py-1 rounded-full font-semibold bg-green-100 text-green-700">
            ✓ Active
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        {/* Store name + slug */}
        <div className="mb-3">
          <h3 className="font-bold text-base sm:text-lg truncate" style={{ color: "var(--text)" }}>
            {store.name}
          </h3>
          <p className="text-xs font-mono mt-0.5 truncate" style={{ color: "var(--text-faint)" }}>
            /store/{store.slug}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="rounded-xl p-3 text-center"
            style={{ backgroundColor: "color-mix(in srgb, var(--border) 30%, transparent)" }}>
            <p className="text-xl font-extrabold" style={{ color: "var(--text)" }}>{store._count.orders}</p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-faint)" }}>Commandes</p>
          </div>
          <div className="rounded-xl p-3 text-center"
            style={{ backgroundColor: "color-mix(in srgb, var(--border) 30%, transparent)" }}>
            <p className="text-sm font-extrabold truncate" style={{ color: "var(--orange)" }}>
              {store.product ? formatPrice(store.product.price) : "—"}
            </p>
            <p className="text-xs mt-0.5" style={{ color: "var(--text-faint)" }}>Prix</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-auto">
          <a href={`/store/${store.slug}`} target="_blank"
            className="flex-1 text-center py-2 rounded-xl text-xs font-semibold transition-all"
            style={{ backgroundColor: "color-mix(in srgb, var(--border) 30%, transparent)", color: "var(--text-muted)" }}>
            👁️ Voir
          </a>
          <Link href={`/stores/${store.id}/edit`}
            className="flex-1 text-center py-2 rounded-xl text-xs font-semibold transition-all"
            style={{ backgroundColor: "color-mix(in srgb, var(--orange) 15%, transparent)", color: "var(--orange)" }}>
            ✏️ Éditer
          </Link>
          <Link href={`/orders?store=${store.id}`}
            className="flex-1 text-center py-2 rounded-xl text-xs font-semibold transition-all"
            style={{ backgroundColor: "color-mix(in srgb, var(--border) 30%, transparent)", color: "var(--text-muted)" }}>
            📦 Ordres
          </Link>
          <button
            onClick={() => setShowConfirm(true)}
            className="w-9 h-9 flex items-center justify-center rounded-xl text-sm transition-all flex-shrink-0"
            style={{ backgroundColor: "color-mix(in srgb, #ef4444 10%, transparent)", color: "#ef4444" }}>
            🗑️
          </button>
        </div>
      </div>

      {/* Delete confirm modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="card p-6 max-w-sm w-full">
            <div className="text-3xl text-center mb-3">⚠️</div>
            <h3 className="font-bold text-center text-lg mb-2" style={{ color: "var(--text)" }}>
              Supprimer cette boutique ?
            </h3>
            <p className="text-sm text-center mb-5" style={{ color: "var(--text-muted)" }}>
              <strong>{store.name}</strong> et toutes ses commandes seront supprimées définitivement.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setShowConfirm(false)}
                className="flex-1 btn-secondary py-2.5 text-sm">
                Annuler
              </button>
              <button onClick={handleDelete} disabled={deleting}
                className="flex-1 py-2.5 text-sm font-semibold rounded-xl text-white transition-all"
                style={{ backgroundColor: "#ef4444" }}>
                {deleting ? "Suppression..." : "Supprimer"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function StoresPage() {
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);

  const loadStores = useCallback(async () => {
    const res = await fetch("/api/stores");
    const data = await res.json();
    setStores(Array.isArray(data) ? data : []);
    setLoading(false);
  }, []);

  useEffect(() => { loadStores(); }, [loadStores]);

  function handleDelete(id: string) {
    setStores((prev) => prev.filter((s) => s.id !== id));
  }

  if (loading) return (
    <div className="flex items-center justify-center h-full p-12">
      <p style={{ color: "var(--text-faint)" }}>Chargement...</p>
    </div>
  );

  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold" style={{ color: "var(--text)" }}>
            Mes boutiques
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
            {stores.length} boutique{stores.length > 1 ? "s" : ""} créée{stores.length > 1 ? "s" : ""}
          </p>
        </div>
        <Link href="/stores/new" className="btn-primary py-2.5 px-5 text-sm w-full sm:w-auto text-center">
          + Nouvelle boutique
        </Link>
      </div>

      {/* Empty state */}
      {stores.length === 0 ? (
        <div className="card p-12 sm:p-16 text-center">
          <div className="text-6xl mb-4">🛍️</div>
          <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text)" }}>
            Aucune boutique pour l&apos;instant
          </h2>
          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
            Crée ta première boutique et commence à vendre en 5 minutes.
          </p>
          <Link href="/stores/new" className="btn-primary inline-block">
            Créer ma première boutique →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {stores.map((store) => (
            <StoreCard key={store.id} store={store} onDelete={handleDelete} />
          ))}

          {/* Add new card */}
          <Link href="/stores/new"
            className="card flex flex-col items-center justify-center p-8 text-center transition-all hover:shadow-lg cursor-pointer group min-h-[280px]"
            style={{ border: "2px dashed var(--border)" }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all group-hover:scale-110"
              style={{ backgroundColor: "color-mix(in srgb, var(--orange) 12%, transparent)" }}>
              <span className="text-2xl">+</span>
            </div>
            <p className="font-bold text-sm" style={{ color: "var(--text-muted)" }}>Nouvelle boutique</p>
            <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>Créer et configurer</p>
          </Link>
        </div>
      )}
    </div>
  );
}
