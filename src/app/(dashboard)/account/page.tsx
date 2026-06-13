"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  createdAt?: string;
}

type Tab = "profile" | "password" | "danger";

function Avatar({ user, onUpload }: { user: User; onUpload: (url: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/user/avatar", { method: "POST", body: fd });
    const data = await res.json();
    if (data.url) onUpload(data.url);
    setUploading(false);
  }

  const initials = user.name
    ?.split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "?";

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative group">
        <div
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden flex items-center justify-center text-white text-3xl font-bold shadow-lg"
          style={{ backgroundColor: "var(--orange)" }}
        >
          {user.image ? (
            <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
          ) : (
            initials
          )}
        </div>

        {/* Upload overlay */}
        <button
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="absolute inset-0 rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
          style={{ backgroundColor: "rgba(0,0,0,0.55)" }}
        >
          <div className="text-center">
            <p className="text-white text-xl">{uploading ? "⏳" : "📷"}</p>
            <p className="text-white text-xs font-semibold mt-0.5">
              {uploading ? "..." : "Changer"}
            </p>
          </div>
        </button>

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={handleFile}
        />
      </div>

      <div className="text-center">
        <p className="font-bold text-lg" style={{ color: "var(--text)" }}>{user.name}</p>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>{user.email}</p>
        {user.createdAt && (
          <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>
            Membre depuis {new Date(user.createdAt).toLocaleDateString("fr-MA", { year: "numeric", month: "long" })}
          </p>
        )}
      </div>

      {user.image && (
        <button
          onClick={async () => {
            await fetch("/api/user", {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ image: "" }),
            });
            onUpload("");
          }}
          className="text-xs hover:underline"
          style={{ color: "var(--text-faint)" }}
        >
          Supprimer la photo
        </button>
      )}
    </div>
  );
}

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("profile");

  // Profile form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [profileMsg, setProfileMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);

  // Password form
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [pwdMsg, setPwdMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [savingPwd, setSavingPwd] = useState(false);
  const [showPwd, setShowPwd] = useState({ current: false, new: false, confirm: false });

  // Danger
  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [deletingAccount, setDeletingAccount] = useState(false);

  useEffect(() => {
    fetch("/api/user").then((r) => r.json()).then((data) => {
      setUser(data);
      setName(data.name || "");
      setEmail(data.email || "");
      setLoading(false);
    });
  }, []);

  async function handleProfileSave(e: React.FormEvent) {
    e.preventDefault();
    setSavingProfile(true);
    setProfileMsg(null);
    const res = await fetch("/api/user", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });
    const data = await res.json();
    if (res.ok) {
      setUser((prev) => prev ? { ...prev, ...data } : data);
      setProfileMsg({ type: "success", text: "Profil mis à jour avec succès !" });
    } else {
      setProfileMsg({ type: "error", text: data.error || "Erreur lors de la mise à jour." });
    }
    setSavingProfile(false);
  }

  async function handlePasswordSave(e: React.FormEvent) {
    e.preventDefault();
    if (newPwd !== confirmPwd) {
      setPwdMsg({ type: "error", text: "Les mots de passe ne correspondent pas." });
      return;
    }
    if (newPwd.length < 6) {
      setPwdMsg({ type: "error", text: "Le mot de passe doit contenir au moins 6 caractères." });
      return;
    }
    setSavingPwd(true);
    setPwdMsg(null);
    const res = await fetch("/api/user", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword: currentPwd, newPassword: newPwd }),
    });
    const data = await res.json();
    if (res.ok) {
      setCurrentPwd(""); setNewPwd(""); setConfirmPwd("");
      setPwdMsg({ type: "success", text: "Mot de passe modifié avec succès !" });
    } else {
      setPwdMsg({ type: "error", text: data.error || "Erreur lors du changement." });
    }
    setSavingPwd(false);
  }

  async function handleDeleteAccount() {
    if (deleteConfirm !== "SUPPRIMER") return;
    setDeletingAccount(true);
    await fetch("/api/user/delete", { method: "DELETE" });
    router.push("/");
  }

  if (loading) return (
    <div className="flex items-center justify-center h-full p-12">
      <p style={{ color: "var(--text-faint)" }}>Chargement...</p>
    </div>
  );

  if (!user) return null;

  const TABS: { id: Tab; label: string; icon: string }[] = [
    { id: "profile",  label: "Profil",          icon: "👤" },
    { id: "password", label: "Mot de passe",    icon: "🔒" },
    { id: "danger",   label: "Zone de danger",  icon: "⚠️" },
  ];

  return (
    <div className="p-4 sm:p-8 max-w-3xl mx-auto">

      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-xl sm:text-2xl font-bold" style={{ color: "var(--text)" }}>
          Mon compte
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
          Gérer votre profil, sécurité et préférences
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">

        {/* Left — Avatar + nav */}
        <div className="lg:w-64 flex-shrink-0 space-y-4">
          <div className="card p-6">
            <Avatar
              user={user}
              onUpload={(url) => {
                setUser((prev) => prev ? { ...prev, image: url } : prev);
                fetch("/api/user", {
                  method: "PATCH",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ image: url }),
                });
              }}
            />
          </div>

          {/* Tab nav */}
          <div className="card p-2 flex lg:flex-col gap-1">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all w-full text-left"
                style={{
                  backgroundColor: tab === t.id
                    ? "color-mix(in srgb, var(--orange) 12%, transparent)"
                    : "transparent",
                  color: tab === t.id ? "var(--orange)" : "var(--text-muted)",
                }}
              >
                <span>{t.icon}</span>
                <span className="hidden sm:block lg:block">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right — Content */}
        <div className="flex-1">

          {/* ── Profile tab ── */}
          {tab === "profile" && (
            <div className="card p-5 sm:p-6">
              <h2 className="font-bold text-base mb-5" style={{ color: "var(--text)" }}>
                Informations du profil
              </h2>
              <form onSubmit={handleProfileSave} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="label">Nom complet</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base">👤</span>
                    <input
                      className="input pl-10"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Votre nom"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="label">Adresse email</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base">✉️</span>
                    <input
                      type="email"
                      className="input pl-10"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="votre@email.com"
                      required
                    />
                  </div>
                </div>

                {/* Account ID */}
                <div>
                  <label className="label">ID Compte</label>
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-mono"
                    style={{ backgroundColor: "color-mix(in srgb, var(--border) 30%, transparent)", border: "1px solid var(--border)" }}>
                    <span style={{ color: "var(--text-faint)" }}>{user.id}</span>
                    <button
                      type="button"
                      onClick={() => navigator.clipboard.writeText(user.id)}
                      className="ml-auto text-xs px-2 py-1 rounded-lg flex-shrink-0"
                      style={{ backgroundColor: "color-mix(in srgb, var(--orange) 15%, transparent)", color: "var(--orange)" }}
                    >
                      Copier
                    </button>
                  </div>
                </div>

                {profileMsg && (
                  <div
                    className="px-4 py-3 rounded-xl text-sm font-medium"
                    style={{
                      backgroundColor: profileMsg.type === "success"
                        ? "color-mix(in srgb, var(--green) 12%, transparent)"
                        : "color-mix(in srgb, #ef4444 12%, transparent)",
                      color: profileMsg.type === "success" ? "var(--green)" : "#ef4444",
                    }}
                  >
                    {profileMsg.type === "success" ? "✅" : "❌"} {profileMsg.text}
                  </div>
                )}

                <button type="submit" disabled={savingProfile} className="btn-primary w-full py-3">
                  {savingProfile ? "Enregistrement..." : "💾 Enregistrer les modifications"}
                </button>
              </form>
            </div>
          )}

          {/* ── Password tab ── */}
          {tab === "password" && (
            <div className="card p-5 sm:p-6">
              <h2 className="font-bold text-base mb-1" style={{ color: "var(--text)" }}>
                Changer le mot de passe
              </h2>
              <p className="text-sm mb-5" style={{ color: "var(--text-muted)" }}>
                Utilisez un mot de passe fort d&apos;au moins 8 caractères.
              </p>

              <form onSubmit={handlePasswordSave} className="space-y-4">
                {/* Strength indicator */}
                {newPwd && (
                  <div className="space-y-1">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4].map((level) => {
                        const strength = [
                          newPwd.length >= 6,
                          newPwd.length >= 8,
                          /[A-Z]/.test(newPwd) || /[0-9]/.test(newPwd),
                          /[^A-Za-z0-9]/.test(newPwd),
                        ];
                        const filled = strength.filter(Boolean).length;
                        return (
                          <div
                            key={level}
                            className="flex-1 h-1.5 rounded-full transition-all"
                            style={{
                              backgroundColor: level <= filled
                                ? filled <= 1 ? "#ef4444"
                                  : filled <= 2 ? "#f97316"
                                    : filled <= 3 ? "#eab308"
                                      : "#22c55e"
                                : "var(--border)",
                            }}
                          />
                        );
                      })}
                    </div>
                    <p className="text-xs" style={{ color: "var(--text-faint)" }}>
                      {(() => {
                        const s = [newPwd.length >= 6, newPwd.length >= 8, /[A-Z0-9]/.test(newPwd), /[^A-Za-z0-9]/.test(newPwd)].filter(Boolean).length;
                        return ["Trop court", "Faible", "Moyen", "Bon", "Excellent"][s];
                      })()}
                    </p>
                  </div>
                )}

                {[
                  { label: "Mot de passe actuel", value: currentPwd, set: setCurrentPwd, key: "current" as const },
                  { label: "Nouveau mot de passe", value: newPwd, set: setNewPwd, key: "new" as const },
                  { label: "Confirmer le nouveau", value: confirmPwd, set: setConfirmPwd, key: "confirm" as const },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="label">{field.label}</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2">🔒</span>
                      <input
                        type={showPwd[field.key] ? "text" : "password"}
                        className="input pl-10 pr-12"
                        value={field.value}
                        onChange={(e) => field.set(e.target.value)}
                        placeholder="••••••••"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPwd((p) => ({ ...p, [field.key]: !p[field.key] }))}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-base"
                        style={{ color: "var(--text-faint)" }}
                      >
                        {showPwd[field.key] ? "🙈" : "👁️"}
                      </button>
                    </div>
                  </div>
                ))}

                {/* Match indicator */}
                {confirmPwd && (
                  <p className="text-xs font-medium" style={{ color: newPwd === confirmPwd ? "var(--green)" : "#ef4444" }}>
                    {newPwd === confirmPwd ? "✅ Les mots de passe correspondent" : "❌ Les mots de passe ne correspondent pas"}
                  </p>
                )}

                {pwdMsg && (
                  <div
                    className="px-4 py-3 rounded-xl text-sm font-medium"
                    style={{
                      backgroundColor: pwdMsg.type === "success"
                        ? "color-mix(in srgb, var(--green) 12%, transparent)"
                        : "color-mix(in srgb, #ef4444 12%, transparent)",
                      color: pwdMsg.type === "success" ? "var(--green)" : "#ef4444",
                    }}
                  >
                    {pwdMsg.type === "success" ? "✅" : "❌"} {pwdMsg.text}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={savingPwd || newPwd !== confirmPwd}
                  className="btn-primary w-full py-3"
                >
                  {savingPwd ? "Modification..." : "🔒 Changer le mot de passe"}
                </button>
              </form>
            </div>
          )}

          {/* ── Danger zone tab ── */}
          {tab === "danger" && (
            <div className="space-y-4">
              {/* Sign out all sessions */}
              <div className="card p-5 sm:p-6" style={{ borderColor: "#f97316", borderWidth: "1px" }}>
                <div className="flex items-start gap-4">
                  <span className="text-2xl flex-shrink-0">🚪</span>
                  <div className="flex-1">
                    <h3 className="font-bold mb-1" style={{ color: "var(--text)" }}>
                      Se déconnecter partout
                    </h3>
                    <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>
                      Déconnectez-vous de tous les appareils et sessions actives.
                    </p>
                    <button
                      className="py-2.5 px-5 rounded-xl text-sm font-semibold transition-all"
                      style={{ backgroundColor: "color-mix(in srgb, #f97316 12%, transparent)", color: "#f97316", border: "1px solid #f97316" }}
                      onClick={async () => {
                        await fetch("/api/auth/signout", { method: "POST" });
                        window.location.href = "/login";
                      }}
                    >
                      Se déconnecter de tous les appareils
                    </button>
                  </div>
                </div>
              </div>

              {/* Delete account */}
              <div className="card p-5 sm:p-6" style={{ borderColor: "#ef4444", borderWidth: "1px" }}>
                <div className="flex items-start gap-4">
                  <span className="text-2xl flex-shrink-0">💀</span>
                  <div className="flex-1">
                    <h3 className="font-bold mb-1" style={{ color: "#ef4444" }}>
                      Supprimer le compte
                    </h3>
                    <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>
                      Cette action est <strong>irréversible</strong>. Toutes vos boutiques, produits et commandes seront supprimés définitivement.
                    </p>

                    <div className="space-y-3">
                      <div>
                        <label className="label text-xs">
                          Tapez <strong style={{ color: "#ef4444" }}>SUPPRIMER</strong> pour confirmer
                        </label>
                        <input
                          className="input"
                          placeholder="SUPPRIMER"
                          value={deleteConfirm}
                          onChange={(e) => setDeleteConfirm(e.target.value)}
                        />
                      </div>
                      <button
                        onClick={handleDeleteAccount}
                        disabled={deleteConfirm !== "SUPPRIMER" || deletingAccount}
                        className="py-2.5 px-5 rounded-xl text-sm font-semibold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                        style={{ backgroundColor: "#ef4444" }}
                      >
                        {deletingAccount ? "Suppression..." : "🗑️ Supprimer définitivement mon compte"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
