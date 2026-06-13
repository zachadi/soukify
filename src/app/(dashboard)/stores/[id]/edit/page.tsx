"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { PageEditor } from "@/components/editor/Editor";
import { ImageUploader } from "@/components/ui/ImageUploader";
import { formatPrice } from "@/lib/utils";

interface Store {
  id: string;
  name: string;
  slug: string;
  product: {
    id: string;
    name: string;
    description: string;
    price: number;
    images: string[];
    pageConfig: unknown;
  } | null;
}

type Tab = "info" | "editor";

export default function StoreEditPage() {
  const params = useParams();
  const router = useRouter();
  const storeId = params.id as string;

  const [store, setStore] = useState<Store | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("editor");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  // Info form state
  const [form, setForm] = useState({
    storeName: "",
    productName: "",
    description: "",
    price: "",
    images: [] as string[],
  });

  const loadStore = useCallback(async () => {
    const res = await fetch(`/api/stores/${storeId}`);
    if (!res.ok) { router.push("/stores"); return; }
    const data = await res.json();
    setStore(data);
    setForm({
      storeName: data.name,
      productName: data.product?.name || "",
      description: data.product?.description || "",
      price: String(data.product?.price || ""),
      images: data.product?.images || [],
    });
    setLoading(false);
  }, [storeId, router]);

  useEffect(() => { loadStore(); }, [loadStore]);

  async function handleInfoSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await fetch(`/api/stores/${storeId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.storeName,
        product: {
          name: form.productName,
          description: form.description,
          price: parseFloat(form.price),
          images: form.images,
        },
      }),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
    setSaving(false);
    loadStore();
  }

  async function handlePageSave(json: string) {
    await fetch(`/api/stores/${storeId}/config`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pageConfig: JSON.parse(json) }),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  if (loading) return (
    <div className="flex items-center justify-center h-full p-12">
      <p style={{ color: "var(--text-faint)" }}>Chargement...</p>
    </div>
  );

  if (!store) return null;

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Topbar */}
      <div className="flex items-center gap-3 px-4 py-3 flex-shrink-0"
        style={{ backgroundColor: "var(--bg-card)", borderBottom: "1px solid var(--border)" }}>
        <Link href="/stores"
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: "color-mix(in srgb, var(--border) 40%, transparent)", color: "var(--text-muted)" }}>
          ←
        </Link>

        <div className="flex-1 min-w-0">
          <p className="font-bold text-sm truncate" style={{ color: "var(--text)" }}>{store.name}</p>
          <p className="text-xs font-mono truncate" style={{ color: "var(--text-faint)" }}>
            /store/{store.slug}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 p-1 rounded-xl flex-shrink-0"
          style={{ backgroundColor: "color-mix(in srgb, var(--border) 40%, transparent)" }}>
          {(["info", "editor"] as Tab[]).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
              style={{
                backgroundColor: tab === t ? "var(--orange)" : "transparent",
                color: tab === t ? "white" : "var(--text-muted)",
              }}>
              {t === "info" ? "⚙️ Infos" : "🎨 Page"}
            </button>
          ))}
        </div>

        <a href={`/store/${store.slug}`} target="_blank"
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium flex-shrink-0"
          style={{ backgroundColor: "color-mix(in srgb, var(--border) 40%, transparent)", color: "var(--text-muted)" }}>
          👁️ Voir
        </a>

        {saved && (
          <span className="text-xs font-medium px-3 py-1.5 rounded-lg flex-shrink-0"
            style={{ backgroundColor: "color-mix(in srgb, var(--green) 15%, transparent)", color: "var(--green)" }}>
            ✅ Sauvegardé
          </span>
        )}
      </div>

      {/* Content */}
      {tab === "info" ? (
        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <div className="max-w-xl mx-auto">
            <form onSubmit={handleInfoSave} className="space-y-5">
              <div className="card p-5 space-y-4">
                <h2 className="font-bold text-sm uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>
                  Boutique
                </h2>
                <div>
                  <label className="label">Nom de la boutique</label>
                  <input required className="input" value={form.storeName}
                    onChange={(e) => setForm({ ...form, storeName: e.target.value })} />
                </div>
                <div>
                  <label className="label">Lien public</label>
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm"
                    style={{ backgroundColor: "color-mix(in srgb, var(--border) 30%, transparent)", border: "1px solid var(--border)" }}>
                    <span style={{ color: "var(--text-faint)" }}>soukify.ma/store/</span>
                    <span className="font-mono font-bold" style={{ color: "var(--orange)" }}>{store.slug}</span>
                    <button type="button"
                      onClick={() => navigator.clipboard.writeText(`/store/${store.slug}`)}
                      className="ml-auto text-xs px-2 py-1 rounded-lg"
                      style={{ backgroundColor: "color-mix(in srgb, var(--orange) 15%, transparent)", color: "var(--orange)" }}>
                      Copier
                    </button>
                  </div>
                </div>
              </div>

              <div className="card p-5 space-y-4">
                <h2 className="font-bold text-sm uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>
                  Produit
                </h2>
                <div>
                  <label className="label">Nom du produit</label>
                  <input required className="input" value={form.productName}
                    onChange={(e) => setForm({ ...form, productName: e.target.value })} />
                </div>
                <div>
                  <label className="label">Description</label>
                  <textarea required className="input resize-none" rows={4} value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
                <div>
                  <label className="label">Prix (MAD)</label>
                  <div className="relative">
                    <input required type="number" min="1" className="input pr-16" value={form.price}
                      onChange={(e) => setForm({ ...form, price: e.target.value })} />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold"
                      style={{ color: "var(--text-faint)" }}>MAD</span>
                  </div>
                </div>
              </div>

              <div className="card p-5 space-y-4">
                <h2 className="font-bold text-sm uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>
                  Photos
                </h2>
                <ImageUploader
                  value={form.images}
                  onChange={(urls) => setForm({ ...form, images: urls })}
                  max={5}
                />
              </div>

              <button type="submit" disabled={saving} className="btn-primary w-full py-3 mb-8">
                {saving ? "Enregistrement..." : "💾 Enregistrer les modifications"}
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-hidden">
          <PageEditor
            productName={store.product?.name}
            productPrice={store.product?.price}
            productImage={store.product?.images?.[0]}
            initialConfig={store.product?.pageConfig ? JSON.stringify(store.product.pageConfig) : null}
            onSave={handlePageSave}
          />
        </div>
      )}
    </div>
  );
}
