"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ImageUploader } from "@/components/ui/ImageUploader";

export default function NewStorePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    storeName: "",
    productName: "",
    description: "",
    price: "",
    images: [] as string[],
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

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

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Erreur lors de la création.");
      setLoading(false);
      return;
    }

    router.push(`/stores/${data.id}/edit`);
  }

  return (
    <div className="p-4 sm:p-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 sm:mb-8">
        <Link href="/stores"
          className="w-9 h-9 rounded-xl flex items-center justify-center transition-all"
          style={{ backgroundColor: "color-mix(in srgb, var(--border) 40%, transparent)", color: "var(--text-muted)" }}>
          ←
        </Link>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold" style={{ color: "var(--text)" }}>
            Nouvelle boutique
          </h1>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            Configure ton produit pour commencer
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Store info */}
        <div className="card p-5 sm:p-6 space-y-4">
          <h2 className="font-bold text-sm uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>
            Informations boutique
          </h2>
          <div>
            <label className="label">Nom de la boutique</label>
            <input required className="input" placeholder="Ex: Boutique Ahmed, Ma Boutique Mode..."
              value={form.storeName} onChange={(e) => setForm({ ...form, storeName: e.target.value })} />
          </div>
        </div>

        {/* Product info */}
        <div className="card p-5 sm:p-6 space-y-4">
          <h2 className="font-bold text-sm uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>
            Produit
          </h2>
          <div>
            <label className="label">Nom du produit</label>
            <input required className="input" placeholder="Ex: Nike Air Max 270, Robe Soirée..."
              value={form.productName} onChange={(e) => setForm({ ...form, productName: e.target.value })} />
          </div>
          <div>
            <label className="label">Description</label>
            <textarea required className="input resize-none" rows={4}
              placeholder="Décrivez votre produit, ses caractéristiques, tailles disponibles..."
              value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div>
            <label className="label">Prix (MAD)</label>
            <div className="relative">
              <input required type="number" min="1" step="0.01" className="input pr-16"
                placeholder="199"
                value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold"
                style={{ color: "var(--text-faint)" }}>MAD</span>
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="card p-5 sm:p-6 space-y-4">
          <h2 className="font-bold text-sm uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>
            Photos du produit
          </h2>
          <ImageUploader
            value={form.images}
            onChange={(urls) => setForm({ ...form, images: urls })}
            max={5}
          />
        </div>

        {error && (
          <p className="text-red-500 text-sm px-4 py-3 rounded-xl"
            style={{ backgroundColor: "color-mix(in srgb, #ef4444 10%, transparent)" }}>
            {error}
          </p>
        )}

        <div className="flex gap-3 pb-8">
          <Link href="/stores" className="btn-secondary flex-1 text-center py-3">
            Annuler
          </Link>
          <button type="submit" disabled={loading} className="btn-primary flex-1 py-3">
            {loading ? "Création..." : "Créer et personnaliser →"}
          </button>
        </div>
      </form>
    </div>
  );
}
