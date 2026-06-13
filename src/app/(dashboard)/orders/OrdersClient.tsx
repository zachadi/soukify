"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ORDER_STATUS_LABELS, MOROCCAN_CITIES } from "@/lib/utils";

interface Order {
  id: string;
  fullName: string;
  phone: string;
  city: string;
  address: string;
  quantity: number;
  note?: string;
  status: string;
  createdAt: string;
  store: { id: string; name: string; slug: string };
}

interface Store {
  id: string;
  name: string;
}

const STATUSES = ["NOUVEAU", "CONFIRME", "LIVRE", "ANNULE"] as const;
const STATUS_TRANSITIONS: Record<string, { label: string; next: string; color: string }> = {
  NOUVEAU:  { label: "✅ Confirmer", next: "CONFIRME", color: "text-yellow-600 hover:bg-yellow-50" },
  CONFIRME: { label: "🚚 Livré",     next: "LIVRE",    color: "text-green-600 hover:bg-green-50" },
  LIVRE:    { label: "—",            next: "",          color: "" },
  ANNULE:   { label: "—",            next: "",          color: "" },
};

const EMPTY_FORM = {
  storeId: "",
  fullName: "",
  phone: "",
  city: "",
  address: "",
  quantity: 1,
  note: "",
  status: "NOUVEAU" as typeof STATUSES[number],
};

interface OrderFormProps {
  form: typeof EMPTY_FORM;
  setForm: (f: typeof EMPTY_FORM) => void;
  stores: Store[];
  onSubmit: () => void;
  onCancel: () => void;
  loading: boolean;
  title: string;
  submitLabel: string;
}

function OrderForm({ form, setForm, stores, onSubmit, onCancel, loading, title, submitLabel }: OrderFormProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.6)" }}>
      <div className="card w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5"
          style={{ borderBottom: "1px solid var(--border)" }}>
          <h2 className="font-bold text-lg" style={{ color: "var(--text)" }}>{title}</h2>
          <button onClick={onCancel} className="text-xl" style={{ color: "var(--text-faint)" }}>✕</button>
        </div>

        <div className="p-5 space-y-4">
          {/* Store selector */}
          <div>
            <label className="label">Boutique</label>
            <select
              className="input"
              value={form.storeId}
              onChange={(e) => setForm({ ...form, storeId: e.target.value })}
              required
            >
              <option value="">Sélectionner une boutique</option>
              {stores.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Nom complet</label>
              <input className="input" placeholder="Ahmed Benali"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
            </div>
            <div>
              <label className="label">Téléphone</label>
              <input className="input" placeholder="06XXXXXXXX"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Ville</label>
              <select className="input" value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}>
                <option value="">Choisir une ville</option>
                {MOROCCAN_CITIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Quantité</label>
              <input type="number" min={1} className="input"
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: parseInt(e.target.value) || 1 })} />
            </div>
          </div>

          <div>
            <label className="label">Adresse complète</label>
            <input className="input" placeholder="Rue, quartier, numéro..."
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>

          <div>
            <label className="label">Note (optionnel)</label>
            <input className="input" placeholder="Taille, couleur, instructions..."
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })} />
          </div>

          <div>
            <label className="label">Statut</label>
            <div className="grid grid-cols-2 gap-2">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setForm({ ...form, status: s })}
                  className="py-2 px-3 rounded-xl text-xs font-semibold transition-all border"
                  style={{
                    backgroundColor: form.status === s
                      ? "var(--orange)"
                      : "color-mix(in srgb, var(--border) 30%, transparent)",
                    color: form.status === s ? "white" : "var(--text-muted)",
                    borderColor: form.status === s ? "var(--orange)" : "var(--border)",
                  }}
                >
                  {ORDER_STATUS_LABELS[s]?.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 p-5" style={{ borderTop: "1px solid var(--border)" }}>
          <button onClick={onCancel} className="btn-secondary flex-1 py-2.5 text-sm">
            Annuler
          </button>
          <button onClick={onSubmit} disabled={loading} className="btn-primary flex-1 py-2.5 text-sm">
            {loading ? "..." : submitLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function OrdersClient({
  initialOrders,
  stores,
  storeFilter,
}: {
  initialOrders: Order[];
  stores: Store[];
  storeFilter?: string;
}) {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [loading, setLoading] = useState(false);

  // Modals
  const [showAdd, setShowAdd] = useState(false);
  const [editOrder, setEditOrder] = useState<Order | null>(null);
  const [deleteOrder, setDeleteOrder] = useState<Order | null>(null);

  // Forms
  const [addForm, setAddForm] = useState({ ...EMPTY_FORM, storeId: stores[0]?.id || "" });
  const [editForm, setEditForm] = useState({ ...EMPTY_FORM });

  // Search
  const [search, setSearch] = useState("");

  const filtered = orders.filter((o) => {
    const q = search.toLowerCase();
    return (
      o.fullName.toLowerCase().includes(q) ||
      o.phone.includes(q) ||
      o.city.toLowerCase().includes(q) ||
      o.store.name.toLowerCase().includes(q)
    );
  });

  async function handleAdd() {
    if (!addForm.storeId || !addForm.fullName || !addForm.phone || !addForm.city || !addForm.address) return;
    setLoading(true);
    const res = await fetch("/api/orders/manage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(addForm),
    });
    if (res.ok) {
      setShowAdd(false);
      setAddForm({ ...EMPTY_FORM, storeId: stores[0]?.id || "" });
      router.refresh();
      // Optimistic update
      const newOrder = await res.json();
      const store = stores.find((s) => s.id === addForm.storeId);
      setOrders((prev) => [{ ...newOrder, store: { id: store!.id, name: store!.name, slug: "" } }, ...prev]);
    }
    setLoading(false);
  }

  function openEdit(order: Order) {
    setEditForm({
      storeId: order.store.id,
      fullName: order.fullName,
      phone: order.phone,
      city: order.city,
      address: order.address,
      quantity: order.quantity,
      note: order.note || "",
      status: order.status as typeof STATUSES[number],
    });
    setEditOrder(order);
  }

  async function handleEdit() {
    if (!editOrder) return;
    setLoading(true);
    const res = await fetch(`/api/orders/${editOrder.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editForm),
    });
    if (res.ok) {
      const updated = await res.json();
      setOrders((prev) => prev.map((o) =>
        o.id === editOrder.id ? { ...o, ...updated } : o
      ));
      setEditOrder(null);
    }
    setLoading(false);
  }

  async function handleDelete() {
    if (!deleteOrder) return;
    setLoading(true);
    await fetch(`/api/orders/${deleteOrder.id}`, { method: "DELETE" });
    setOrders((prev) => prev.filter((o) => o.id !== deleteOrder.id));
    setDeleteOrder(null);
    setLoading(false);
  }

  async function quickStatus(orderId: string, status: string) {
    await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status } : o));
  }

  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold" style={{ color: "var(--text)" }}>Commandes</h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
            {filtered.length} commande{filtered.length > 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="btn-primary py-2.5 px-5 text-sm w-full sm:w-auto"
        >
          + Ajouter une commande
        </button>
      </div>

      {/* Search + filter bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <input
          className="input flex-1"
          placeholder="🔍 Rechercher par nom, téléphone, ville..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {stores.length > 1 && (
          <div className="flex gap-2 flex-wrap">
            <a href="/orders"
              className="px-3 py-2 rounded-xl text-xs font-semibold transition-all"
              style={{
                backgroundColor: !storeFilter ? "var(--orange)" : "color-mix(in srgb, var(--border) 40%, transparent)",
                color: !storeFilter ? "white" : "var(--text-muted)",
              }}>
              Toutes
            </a>
            {stores.map((s) => (
              <a key={s.id} href={`/orders?store=${s.id}`}
                className="px-3 py-2 rounded-xl text-xs font-semibold transition-all"
                style={{
                  backgroundColor: storeFilter === s.id ? "var(--orange)" : "color-mix(in srgb, var(--border) 40%, transparent)",
                  color: storeFilter === s.id ? "white" : "var(--text-muted)",
                }}>
                {s.name}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {STATUSES.map((s) => {
          const count = orders.filter((o) => o.status === s).length;
          return (
            <div key={s} className="card p-3 text-center">
              <p className="text-xl font-extrabold" style={{ color: "var(--text)" }}>{count}</p>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${ORDER_STATUS_LABELS[s]?.color}`}>
                {ORDER_STATUS_LABELS[s]?.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Empty */}
      {filtered.length === 0 && (
        <div className="card p-12 text-center">
          <p className="text-4xl mb-3">📭</p>
          <p className="font-bold mb-1" style={{ color: "var(--text)" }}>
            {search ? "Aucun résultat" : "Aucune commande"}
          </p>
          <p className="text-sm" style={{ color: "var(--text-faint)" }}>
            {search ? "Essayez un autre terme" : "Les commandes apparaîtront ici"}
          </p>
        </div>
      )}

      {/* Desktop table */}
      {filtered.length > 0 && (
        <>
          <div className="card overflow-hidden hidden sm:block">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)", backgroundColor: "color-mix(in srgb, var(--border) 20%, transparent)" }}>
                  {["Client", "Boutique", "Ville", "Qté", "Note", "Date", "Statut", "Actions"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider"
                      style={{ color: "var(--text-muted)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => {
                  const transition = STATUS_TRANSITIONS[order.status];
                  return (
                    <tr key={order.id} className="transition-colors group"
                      style={{ borderBottom: "1px solid var(--border)" }}>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-sm" style={{ color: "var(--text)" }}>{order.fullName}</p>
                        <p className="text-xs" style={{ color: "var(--text-faint)" }}>{order.phone}</p>
                      </td>
                      <td className="px-4 py-3 text-xs font-medium" style={{ color: "var(--orange)" }}>
                        {order.store.name}
                      </td>
                      <td className="px-4 py-3 text-sm" style={{ color: "var(--text-muted)" }}>{order.city}</td>
                      <td className="px-4 py-3 text-sm text-center" style={{ color: "var(--text-muted)" }}>{order.quantity}</td>
                      <td className="px-4 py-3 text-xs max-w-[120px] truncate" style={{ color: "var(--text-faint)" }}>
                        {order.note || "—"}
                      </td>
                      <td className="px-4 py-3 text-xs" style={{ color: "var(--text-faint)" }}>
                        {new Date(order.createdAt).toLocaleDateString("fr-MA")}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${ORDER_STATUS_LABELS[order.status]?.color}`}>
                          {ORDER_STATUS_LABELS[order.status]?.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {/* Quick status */}
                          {transition?.next && (
                            <button
                              onClick={() => quickStatus(order.id, transition.next)}
                              className={`text-xs px-2 py-1 rounded-lg transition-colors ${transition.color}`}
                            >
                              {transition.label}
                            </button>
                          )}
                          {order.status === "NOUVEAU" && (
                            <button
                              onClick={() => quickStatus(order.id, "ANNULE")}
                              className="text-xs px-2 py-1 rounded-lg text-red-400 hover:bg-red-50 transition-colors"
                            >
                              ✗
                            </button>
                          )}
                          {/* Edit */}
                          <button
                            onClick={() => openEdit(order)}
                            className="text-xs px-2 py-1 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                            style={{ color: "var(--text-muted)", backgroundColor: "color-mix(in srgb, var(--border) 40%, transparent)" }}
                          >
                            ✏️
                          </button>
                          {/* Delete */}
                          <button
                            onClick={() => setDeleteOrder(order)}
                            className="text-xs px-2 py-1 rounded-lg transition-colors opacity-0 group-hover:opacity-100 hover:bg-red-50 hover:text-red-500"
                            style={{ color: "var(--text-faint)" }}
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="sm:hidden space-y-3">
            {filtered.map((order) => {
              const transition = STATUS_TRANSITIONS[order.status];
              return (
                <div key={order.id} className="card p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-bold text-sm" style={{ color: "var(--text)" }}>{order.fullName}</p>
                      <p className="text-xs mt-0.5" style={{ color: "var(--text-faint)" }}>{order.phone}</p>
                      <p className="text-xs mt-0.5 font-medium" style={{ color: "var(--orange)" }}>
                        {order.store.name}
                      </p>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${ORDER_STATUS_LABELS[order.status]?.color}`}>
                      {ORDER_STATUS_LABELS[order.status]?.label}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs" style={{ color: "var(--text-muted)" }}>
                    <span>📍 {order.city}</span>
                    <span>📦 Qté: {order.quantity}</span>
                    <span className="col-span-2 truncate">🏠 {order.address}</span>
                    {order.note && <span className="col-span-2 truncate">📝 {order.note}</span>}
                    <span>📅 {new Date(order.createdAt).toLocaleDateString("fr-MA")}</span>
                  </div>

                  <div className="flex gap-2 pt-1" style={{ borderTop: "1px solid var(--border)" }}>
                    {transition?.next && (
                      <button
                        onClick={() => quickStatus(order.id, transition.next)}
                        className={`flex-1 text-xs py-2 rounded-lg font-medium transition-colors ${transition.color}`}
                        style={{ backgroundColor: "color-mix(in srgb, var(--border) 30%, transparent)" }}
                      >
                        {transition.label}
                      </button>
                    )}
                    {order.status === "NOUVEAU" && (
                      <button
                        onClick={() => quickStatus(order.id, "ANNULE")}
                        className="flex-1 text-xs py-2 rounded-lg font-medium text-red-400"
                        style={{ backgroundColor: "color-mix(in srgb, #ef4444 8%, transparent)" }}
                      >
                        ✗ Annuler
                      </button>
                    )}
                    <button
                      onClick={() => openEdit(order)}
                      className="px-3 py-2 rounded-lg text-xs font-medium"
                      style={{ backgroundColor: "color-mix(in srgb, var(--border) 40%, transparent)", color: "var(--text-muted)" }}
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => setDeleteOrder(order)}
                      className="px-3 py-2 rounded-lg text-xs"
                      style={{ backgroundColor: "color-mix(in srgb, #ef4444 8%, transparent)", color: "#ef4444" }}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* ── Add Modal ── */}
      {showAdd && (
        <OrderForm
          form={addForm}
          setForm={setAddForm}
          stores={stores}
          onSubmit={handleAdd}
          onCancel={() => setShowAdd(false)}
          loading={loading}
          title="➕ Nouvelle commande"
          submitLabel="Créer la commande"
        />
      )}

      {/* ── Edit Modal ── */}
      {editOrder && (
        <OrderForm
          form={editForm}
          setForm={setEditForm}
          stores={stores}
          onSubmit={handleEdit}
          onCancel={() => setEditOrder(null)}
          loading={loading}
          title="✏️ Modifier la commande"
          submitLabel="Enregistrer"
        />
      )}

      {/* ── Delete Confirm ── */}
      {deleteOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.6)" }}>
          <div className="card p-6 max-w-sm w-full">
            <div className="text-4xl text-center mb-3">🗑️</div>
            <h3 className="font-bold text-center text-lg mb-2" style={{ color: "var(--text)" }}>
              Supprimer cette commande ?
            </h3>
            <p className="text-sm text-center mb-5" style={{ color: "var(--text-muted)" }}>
              La commande de <strong>{deleteOrder.fullName}</strong> sera supprimée définitivement.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteOrder(null)} className="btn-secondary flex-1 py-2.5 text-sm">
                Annuler
              </button>
              <button
                onClick={handleDelete}
                disabled={loading}
                className="flex-1 py-2.5 text-sm font-semibold rounded-xl text-white transition-all"
                style={{ backgroundColor: "#ef4444" }}
              >
                {loading ? "Suppression..." : "Supprimer"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
