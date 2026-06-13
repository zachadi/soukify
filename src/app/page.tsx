import Link from "next/link";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export default function HomePage() {
  return (
    <main style={{ backgroundColor: "var(--bg)", minHeight: "100vh" }}>

      {/* ── Navbar ── */}
      <nav
        className="sticky top-0 z-50 w-full backdrop-blur-md"
        style={{
          backgroundColor: "color-mix(in srgb, var(--bg-card) 90%, transparent)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="w-full max-w-screen-xl mx-auto flex items-center justify-between px-4 sm:px-8 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "var(--orange)" }}>
              <span className="text-white font-bold text-base sm:text-lg">S</span>
            </div>
            <span className="text-xl sm:text-2xl font-bold" style={{ color: "var(--text)" }}>Soukify</span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <Link href="/login" className="btn-secondary py-2 px-4 text-sm hidden sm:inline-block">Se connecter</Link>
            <Link href="/register" className="btn-primary py-2 px-4 text-sm">Commencer</Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="w-full" style={{ background: "linear-gradient(135deg, color-mix(in srgb, var(--orange) 8%, var(--bg)) 0%, var(--bg) 60%)" }}>
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-8 py-16 sm:py-24 lg:py-32">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

            {/* Left text */}
            <div className="flex-1 text-center lg:text-left">
              <span
                className="inline-block text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-5"
                style={{ backgroundColor: "color-mix(in srgb, var(--orange) 15%, transparent)", color: "var(--orange)" }}
              >
                🇲🇦 Fait pour les vendeurs marocains
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight mb-6" style={{ color: "var(--text)" }}>
                Vends<br />
                <span style={{ color: "var(--orange)" }}>n&apos;importe quoi</span><br />
                en 5 minutes.
              </h1>

              <p className="text-base sm:text-lg lg:text-xl mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                Crée ta boutique en ligne, active le Cash à la Livraison, et partage ton lien sur Instagram ou WhatsApp. Sans carte bancaire, sans code.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Link href="/register" className="btn-primary text-base sm:text-lg px-8 py-4 w-full sm:w-auto text-center">
                  Commencer gratuitement →
                </Link>
                <Link href="/login" className="btn-secondary text-base sm:text-lg px-8 py-4 w-full sm:w-auto text-center">
                  Se connecter
                </Link>
              </div>
              <p className="text-xs sm:text-sm mt-4" style={{ color: "var(--text-faint)" }}>
                Gratuit · Aucune carte requise · Prêt en 5 min
              </p>
            </div>

            {/* Right mockup */}
            <div className="flex-1 w-full max-w-sm lg:max-w-md mx-auto">
              <div className="card p-4 sm:p-6 shadow-2xl">
                {/* Fake product page preview */}
                <div className="rounded-xl overflow-hidden mb-4" style={{ backgroundColor: "color-mix(in srgb, var(--orange) 10%, transparent)", aspectRatio: "4/3" }}>
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-5xl mb-2">👟</div>
                      <p className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>Photo produit</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="inline-block text-xs px-2 py-1 rounded-full font-semibold mb-2" style={{ backgroundColor: "color-mix(in srgb, var(--orange) 15%, transparent)", color: "var(--orange)" }}>🔥 Offre limitée</span>
                    <h3 className="font-bold text-lg" style={{ color: "var(--text)" }}>Nike Air Max 270</h3>
                    <p className="text-2xl font-extrabold" style={{ color: "var(--orange)" }}>450 MAD</p>
                  </div>
                  <div className="space-y-2">
                    <div className="h-10 rounded-xl" style={{ backgroundColor: "var(--border)" }} />
                    <div className="h-10 rounded-xl" style={{ backgroundColor: "var(--border)" }} />
                    <div className="grid grid-cols-2 gap-2">
                      <div className="h-10 rounded-xl" style={{ backgroundColor: "var(--border)" }} />
                      <div className="h-10 rounded-xl" style={{ backgroundColor: "var(--border)" }} />
                    </div>
                    <div className="h-12 rounded-xl flex items-center justify-center font-bold text-white" style={{ backgroundColor: "var(--green)" }}>
                      Commander maintenant
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="w-full" style={{ backgroundColor: "var(--orange)" }}>
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-8 py-6">
          <div className="grid grid-cols-3 gap-4 text-center text-white">
            {[
              { value: "500+", label: "Vendeurs actifs" },
              { value: "10k+", label: "Commandes livrées" },
              { value: "5 min", label: "Pour démarrer" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl sm:text-3xl font-extrabold">{s.value}</p>
                <p className="text-xs sm:text-sm opacity-80 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="w-full py-16 sm:py-20" style={{ backgroundColor: "color-mix(in srgb, var(--border) 20%, transparent)" }}>
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-3" style={{ color: "var(--text)" }}>
              Comment ça marche ?
            </h2>
            <p className="text-sm sm:text-base" style={{ color: "var(--text-muted)" }}>3 étapes simples pour commencer à vendre</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {[
              { step: "01", icon: "📝", title: "Crée ton produit", desc: "Ajoute le nom, la description, le prix et jusqu'à 5 photos de ton produit." },
              { step: "02", icon: "🎨", title: "Personnalise ta page", desc: "Glisse et dépose des blocs pour créer une page produit qui convertit." },
              { step: "03", icon: "🚀", title: "Partage et vends", desc: "Copie ton lien et partage-le sur WhatsApp, Instagram ou TikTok." },
            ].map((s, i) => (
              <div key={s.step} className="relative">
                {/* Connector line desktop */}
                {i < 2 && (
                  <div className="hidden sm:block absolute top-8 left-full w-full h-0.5 z-0"
                    style={{ backgroundColor: "var(--border)", width: "calc(100% - 4rem)", left: "calc(50% + 2rem)" }} />
                )}
                <div className="card p-6 sm:p-8 text-center relative z-10">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl mx-auto mb-4"
                    style={{ backgroundColor: "color-mix(in srgb, var(--orange) 15%, transparent)" }}>
                    {s.icon}
                  </div>
                  <p className="text-xs font-extrabold mb-2 tracking-widest uppercase" style={{ color: "var(--orange)" }}>Étape {s.step}</p>
                  <h3 className="font-bold text-base sm:text-lg mb-2" style={{ color: "var(--text)" }}>{s.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="w-full py-16 sm:py-20">
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-3" style={{ color: "var(--text)" }}>
              Tout ce dont tu as besoin
            </h2>
            <p className="text-sm sm:text-base" style={{ color: "var(--text-muted)" }}>Conçu spécialement pour le marché marocain</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              { icon: "⚡", title: "Prêt en 5 min",       desc: "Configure ton produit, personnalise ta page, partage ton lien. Tout en quelques minutes." },
              { icon: "💰", title: "Cash à la livraison", desc: "Pas de gateway, pas de frais cachés. Le client paie à la réception de sa commande." },
              { icon: "📦", title: "Gestion commandes",   desc: "Dashboard complet : Nouveau → Confirmé → Livré. Ne perds plus aucune commande." },
              { icon: "🖼️", title: "Multi-images",        desc: "Ajoute jusqu'à 5 photos avec galerie interactive et thumbnails cliquables." },
              { icon: "🎨", title: "Drag & Drop Editor",  desc: "Personnalise ta page sans toucher au code. Héro, description, badges, formulaire." },
              { icon: "🇲🇦", title: "100% Maroc",         desc: "27 villes marocaines, interface FR/AR, pensé pour les vendeurs locaux." },
            ].map((f) => (
              <div key={f.title} className="card p-5 sm:p-6 flex gap-4 items-start group hover:shadow-lg transition-all duration-200"
                style={{ borderColor: "var(--border)" }}>
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-xl sm:text-2xl transition-all"
                  style={{ backgroundColor: "color-mix(in srgb, var(--orange) 12%, transparent)" }}>
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base mb-1.5" style={{ color: "var(--text)" }}>{f.title}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="w-full py-16 sm:py-20" style={{ backgroundColor: "color-mix(in srgb, var(--border) 20%, transparent)" }}>
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold mb-3" style={{ color: "var(--text)" }}>
              Ils vendent déjà avec Soukify
            </h2>
            <p className="text-sm sm:text-base" style={{ color: "var(--text-muted)" }}>Des vendeurs réels, des résultats réels</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              { name: "Fatima Z.", city: "Casablanca", emoji: "👗", product: "Mode & vêtements", text: "J'ai créé ma boutique en 10 minutes. Mes clientes commandent directement depuis le lien WhatsApp !" },
              { name: "Youssef M.", city: "Marrakech", emoji: "👟", product: "Chaussures sport",  text: "Avant j'utilisais Google Forms. Soukify c'est 10 fois mieux et mes commandes sont bien organisées." },
              { name: "Sara A.",   city: "Rabat",      emoji: "💄", product: "Cosmétiques",       text: "Le formulaire COD est parfait. Mes clients comprennent tout de suite comment commander." },
            ].map((t) => (
              <div key={t.name} className="card p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-muted)" }}>
                    &ldquo;{t.text}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                    style={{ backgroundColor: "color-mix(in srgb, var(--orange) 15%, transparent)" }}>
                    {t.emoji}
                  </div>
                  <div>
                    <p className="text-sm font-bold" style={{ color: "var(--text)" }}>{t.name}</p>
                    <p className="text-xs" style={{ color: "var(--text-faint)" }}>{t.product} · {t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="w-full py-16 sm:py-24" style={{ backgroundColor: "var(--orange)" }}>
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-8 text-center">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Prêt à commencer à vendre ?
          </h2>
          <p className="text-base sm:text-lg text-orange-100 mb-8 max-w-xl mx-auto">
            Rejoins des centaines de vendeurs marocains qui utilisent Soukify chaque jour.
          </p>
          <Link
            href="/register"
            className="inline-block bg-white font-bold text-base sm:text-lg px-8 sm:px-12 py-3 sm:py-4 rounded-xl transition-all hover:scale-105 active:scale-95 w-full sm:w-auto"
            style={{ color: "var(--orange)" }}
          >
            Créer ma boutique gratuitement →
          </Link>
          <p className="text-xs text-orange-200 mt-4">Gratuit · Sans carte bancaire · En ligne en 5 minutes</p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="w-full py-8 sm:py-10" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="w-full max-w-screen-xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: "var(--orange)" }}>
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="text-lg font-bold" style={{ color: "var(--text)" }}>Soukify</span>
            </div>

            <p className="text-xs sm:text-sm text-center order-last sm:order-none" style={{ color: "var(--text-faint)" }}>
              © 2025 Soukify · Fait avec ❤️ au Maroc 🇲🇦
            </p>

            <div className="flex items-center gap-4 sm:gap-6">
              <Link href="/login" className="text-xs sm:text-sm hover:underline transition-colors" style={{ color: "var(--text-muted)" }}>
                Se connecter
              </Link>
              <Link href="/register" className="text-xs sm:text-sm hover:underline transition-colors" style={{ color: "var(--text-muted)" }}>
                S&apos;inscrire
              </Link>
            </div>
          </div>
        </div>
      </footer>

    </main>
  );
}
