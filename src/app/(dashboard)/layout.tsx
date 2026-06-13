import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { signOut } from "@/lib/auth";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const NAV = [
  { href: "/dashboard", icon: "🏠", label: "Dashboard" },
  { href: "/stores",    icon: "🛍️", label: "Boutiques" },
  { href: "/orders",    icon: "📦", label: "Commandes" },
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const initials = session.user.name
    ?.split(" ")
    .map((w: string) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "?";

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: "var(--bg)" }}>

      {/* ── Sidebar desktop ── */}
      <aside className="hidden md:flex w-60 flex-col fixed inset-y-0 left-0 z-40"
        style={{ backgroundColor: "var(--sidebar)", borderRight: "1px solid var(--sidebar-border)" }}>

        <div className="p-5 flex items-center justify-between"
          style={{ borderBottom: "1px solid var(--sidebar-border)" }}>
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: "var(--orange)" }}>
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="text-xl font-bold" style={{ color: "var(--text)" }}>Soukify</span>
          </Link>
          <ThemeToggle />
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="nav-link">
              <span>{n.icon}</span>
              {n.label}
            </Link>
          ))}
        </nav>

        {/* User section */}
        <div className="p-4" style={{ borderTop: "1px solid var(--sidebar-border)" }}>
          <Link href="/account"
            className="flex items-center gap-3 p-3 rounded-xl transition-all mb-2 group"
            style={{ backgroundColor: "color-mix(in srgb, var(--border) 20%, transparent)" }}>
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 overflow-hidden"
              style={{ backgroundColor: "var(--orange)", color: "white" }}>
              {(session.user as { image?: string }).image ? (
                <img
                  src={(session.user as { image?: string }).image}
                  alt=""
                  className="w-full h-full object-cover"
                />
              ) : initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate" style={{ color: "var(--text)" }}>
                {session.user.name}
              </p>
              <p className="text-xs truncate" style={{ color: "var(--text-faint)" }}>
                Paramètres du compte
              </p>
            </div>
            <span className="text-xs" style={{ color: "var(--text-faint)" }}>→</span>
          </Link>

          <form action={async () => { "use server"; await signOut({ redirectTo: "/login" }); }}>
            <button className="w-full text-sm text-left px-3 py-2 rounded-lg transition-colors hover:text-red-500"
              style={{ color: "var(--text-faint)" }}>
              🚪 Se déconnecter
            </button>
          </form>
        </div>
      </aside>

      {/* ── Main ── */}
      <div className="flex-1 md:ml-60 flex flex-col min-h-screen">

        {/* Mobile topbar */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 sticky top-0 z-30"
          style={{ backgroundColor: "var(--sidebar)", borderBottom: "1px solid var(--sidebar-border)" }}>
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: "var(--orange)" }}>
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="font-bold" style={{ color: "var(--text)" }}>Soukify</span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/account"
              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold overflow-hidden"
              style={{ backgroundColor: "var(--orange)", color: "white" }}>
              {(session.user as { image?: string }).image ? (
                <img src={(session.user as { image?: string }).image} alt="" className="w-full h-full object-cover" />
              ) : initials}
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-auto pb-20 md:pb-0">
          {children}
        </main>

        {/* ── Bottom nav mobile ── */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex"
          style={{ backgroundColor: "var(--sidebar)", borderTop: "1px solid var(--sidebar-border)" }}>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}
              className="flex-1 flex flex-col items-center justify-center py-3 gap-0.5 text-xs font-medium transition-colors hover:text-orange-500"
              style={{ color: "var(--text-muted)" }}>
              <span className="text-xl">{n.icon}</span>
              {n.label}
            </Link>
          ))}
          <Link href="/account"
            className="flex-1 flex flex-col items-center justify-center py-3 gap-0.5 text-xs font-medium"
            style={{ color: "var(--text-muted)" }}>
            <span className="text-xl">👤</span>
            Compte
          </Link>
        </nav>
      </div>
    </div>
  );
}
