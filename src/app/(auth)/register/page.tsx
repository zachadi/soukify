"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: fd.get("name"), email: fd.get("email"), password: fd.get("password") }),
    });
    const data = await res.json();
    if (!res.ok) { setError(data.error || "Une erreur s'est produite."); setLoading(false); }
    else router.push("/login");
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ backgroundColor: "var(--bg)" }}>
      <div className="absolute top-4 right-4"><ThemeToggle /></div>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "var(--orange)" }}>
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-2xl font-bold" style={{ color: "var(--text)" }}>Soukify</span>
          </Link>
          <p className="mt-3 text-sm" style={{ color: "var(--text-muted)" }}>Crée ton compte vendeur gratuitement</p>
        </div>
        <div className="card p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Nom complet</label>
              <input name="name" type="text" required placeholder="Ahmed Benali" className="input" />
            </div>
            <div>
              <label className="label">Email</label>
              <input name="email" type="email" required placeholder="toi@exemple.com" className="input" />
            </div>
            <div>
              <label className="label">Mot de passe</label>
              <input name="password" type="password" required minLength={6} placeholder="Min. 6 caractères" className="input" />
            </div>
            {error && (
              <p className="text-red-500 text-sm px-4 py-3 rounded-lg" style={{ backgroundColor: "color-mix(in srgb, #ef4444 10%, transparent)" }}>
                {error}
              </p>
            )}
            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? "Création..." : "Créer mon compte"}
            </button>
          </form>
          <p className="text-center text-sm mt-6" style={{ color: "var(--text-muted)" }}>
            Déjà un compte ?{" "}
            <Link href="/login" className="font-semibold hover:underline" style={{ color: "var(--orange)" }}>
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
