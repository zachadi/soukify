"use client";
import { useState, useEffect } from "react";
import { PageEditor } from "@/components/editor/Editor";
import { ImageUploader } from "@/components/ui/ImageUploader";

export default function StoreEditPage() {
  const [store, setStore] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<"setup" | "editor">("setup");
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    storeName: "",
    productName: "",
    description: "",
    price: "",
    images: [] as string[],
  });

  useEffect(() => {
    fetch("/api/stores")
      .then((r) => r.json())
      .then((stores) => {
        if (stores[0]) { setStore(stores[0]); setMode("editor"); }
        setLoading(false);
      });
  }, []);

  async function handleSetup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/stores", {
      method: "POST",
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
    setStore(await res.json());
    setMode("editor");
    setLoading(false);
  }

  async function handleSave(json: string) {
    if (!store) return;
    await fetch(`/api/stores/${store.id}/config`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pageConfig: JSON.parse(json) }),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  if (loading) return (
    <div className="flex items-center justify-center h-full p-8">
      <p className="text-slate-400">Chargement...</p>
    </div>
  );

  if (mode === "setup") return (
    <div className="p-8 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-slate-800 mb-2">Crée ta boutique</h1>
      <p className="text-slate-500 mb-8">Configure ton produit, puis personnalise la page.</p>

      <form onSubmit={handleSetup} className="card p-8 space-y-6">
        <div>
          <label className="label">Nom de ta boutique</label>
          <input required className="input" placeholder="Ex: Boutique Ahmed"
            value={form.storeName} onChange={(e) => setForm({ ...form, storeName: e.target.value })} />
        </div>

        <div>
          <label className="label">Nom du produit</label>
          <input required className="input" placeholder="Ex: Chaussures Nike Air Max"
            value={form.productName} onChange={(e) => setForm({ ...form, productName: e.target.value })} />
        </div>

        <div>
          <label className="label">Description</label>
          <textarea required className="input resize-none" rows={4}
            placeholder="Décrivez votre produit..."
            value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>

        <div>
          <label className="label">Prix (MAD)</label>
          <input required type="number" min="1" className="input" placeholder="199"
            value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        </div>

        <div>
          <label className="label">Photos du produit</label>
          <ImageUploader
            value={form.images}
            onChange={(urls) => setForm({ ...form, images: urls })}
            max={5}
          />
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full">
          Créer et personnaliser →
        </button>
      </form>
    </div>
  );

  return (
    <div className="h-screen flex flex-col relative">
      {saved && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-green-600 text-white px-6 py-3 rounded-xl shadow-lg z-50 text-sm font-medium">
          ✅ Page enregistrée !
        </div>
      )}
      <PageEditor
        productName={store?.product?.name}
        productPrice={store?.product?.price}
        productImage={store?.product?.images?.[0]}
        initialConfig={store?.product?.pageConfig ? JSON.stringify(store.product.pageConfig) : null}
        onSave={handleSave}
      />
    </div>
  );
}
