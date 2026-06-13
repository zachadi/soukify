"use client";

import { useEditor } from "@craftjs/core";
import { InlineUploader } from "@/components/ui/InlineUploader";

const FONT_WEIGHTS = ["normal", "medium", "semibold", "bold", "extrabold"];
const TEXT_ALIGNS  = ["left", "center", "right"];
const LINE_STYLES  = ["solid", "dashed", "dotted"];

export function SettingsPanel() {
  const { selected, actions } = useEditor((state) => {
    const [id] = state.events.selected;
    if (id) {
      return {
        selected: {
          id,
          name: state.nodes[id]?.data?.displayName || state.nodes[id]?.data?.name,
          props: state.nodes[id]?.data?.props,
          isDeletable: state.nodes[id]?.data?.name !== "CODFormBlock",
        },
      };
    }
    return { selected: null };
  });

  if (!selected) {
    return (
      <div className="w-64 flex flex-col flex-shrink-0"
        style={{ backgroundColor: "var(--bg-card)", borderLeft: "1px solid var(--border)" }}>
        <div className="px-4 py-3" style={{ borderBottom: "1px solid var(--border)" }}>
          <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>
            Propriétés
          </p>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <p className="text-4xl mb-3">👆</p>
          <p className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>Clique sur un bloc</p>
          <p className="text-xs mt-1" style={{ color: "var(--text-faint)" }}>pour modifier ses propriétés</p>
        </div>
      </div>
    );
  }

  const { id, name, props, isDeletable } = selected;

  function updateProp(key: string, value: unknown) {
    actions.setProp(id, (p: Record<string, unknown>) => { p[key] = value; });
  }

  function renderField(key: string, value: unknown) {
    if (key === "children" || key === "reviews") return null;

    const label = key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (s) => s.toUpperCase());

    // ── Images array (HeroBlock) ──
    if (key === "images" && Array.isArray(value)) {
      return (
        <div key={key}>
          <label className="label text-xs">Photos du produit</label>
          <InlineUploader
            value={value as string[]}
            onChange={(urls) => updateProp("images", urls)}
            max={5}
          />
        </div>
      );
    }

    // ── Single image URL (ImageBlock) ──
    if (key === "src" || key === "image") {
      return (
        <div key={key}>
          <label className="label text-xs">{label}</label>
          <InlineUploader
            value={(value as string) ? [value as string] : []}
            onChange={(urls) => updateProp(key, urls[0] || "")}
            max={1}
          />
        </div>
      );
    }

    // ── Color picker ──
    if (typeof value === "string" &&
      (key.toLowerCase().includes("color") || key.toLowerCase().includes("bg"))) {
      return (
        <div key={key}>
          <label className="label text-xs">{label}</label>
          <div className="flex gap-2 items-center">
            <input
              type="color"
              value={value || "#ffffff"}
              onChange={(e) => updateProp(key, e.target.value)}
              className="w-9 h-9 rounded-lg cursor-pointer border p-0.5 flex-shrink-0"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-input)" }}
            />
            <input
              type="text"
              value={value}
              onChange={(e) => updateProp(key, e.target.value)}
              className="input flex-1 text-xs py-2"
            />
          </div>
        </div>
      );
    }

    // ── Number ──
    if (typeof value === "number" ||
      (typeof value === "string" && !isNaN(Number(value)) && key !== "content" && value !== "")) {
      return (
        <div key={key}>
          <label className="label text-xs">{label}</label>
          <input
            type="number"
            value={value as number}
            onChange={(e) => updateProp(key,
              ["fontSize", "thickness", "margin", "hours"].includes(key)
                ? parseInt(e.target.value)
                : parseFloat(e.target.value)
            )}
            className="input text-xs py-2"
          />
        </div>
      );
    }

    // ── Boolean toggle ──
    if (typeof value === "boolean") {
      return (
        <div key={key} className="flex items-center justify-between py-1">
          <label className="text-xs font-medium" style={{ color: "var(--text-muted)" }}>{label}</label>
          <button
            type="button"
            onClick={() => updateProp(key, !value)}
            className="relative w-10 h-5 rounded-full transition-all flex-shrink-0"
            style={{ backgroundColor: value ? "var(--orange)" : "var(--border)" }}
          >
            <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${value ? "left-5" : "left-0.5"}`} />
          </button>
        </div>
      );
    }

    // ── Font weight ──
    if (key === "fontWeight") {
      return (
        <div key={key}>
          <label className="label text-xs">{label}</label>
          <select value={value as string} onChange={(e) => updateProp(key, e.target.value)} className="input text-xs py-2">
            {FONT_WEIGHTS.map((w) => <option key={w} value={w}>{w}</option>)}
          </select>
        </div>
      );
    }

    // ── Text align ──
    if (key === "textAlign") {
      return (
        <div key={key}>
          <label className="label text-xs">{label}</label>
          <div className="flex gap-1.5">
            {TEXT_ALIGNS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => updateProp(key, a)}
                className="flex-1 py-1.5 rounded-lg text-xs font-bold transition-all"
                style={{
                  backgroundColor: value === a ? "var(--orange)" : "color-mix(in srgb, var(--border) 40%, transparent)",
                  color: value === a ? "white" : "var(--text-muted)",
                }}
              >
                {a === "left" ? "⬅" : a === "center" ? "↔" : "➡"}
              </button>
            ))}
          </div>
        </div>
      );
    }

    // ── Line style ──
    if (key === "style") {
      return (
        <div key={key}>
          <label className="label text-xs">{label}</label>
          <select value={value as string} onChange={(e) => updateProp(key, e.target.value)} className="input text-xs py-2">
            {LINE_STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      );
    }

    // ── Long text / textarea ──
    if (typeof value === "string" &&
      (value.length > 60 || ["content", "text", "desc", "description"].includes(key))) {
      return (
        <div key={key}>
          <label className="label text-xs">{label}</label>
          <textarea
            value={value}
            onChange={(e) => updateProp(key, e.target.value)}
            rows={4}
            className="input resize-none text-xs py-2"
          />
        </div>
      );
    }

    // ── Short string ──
    if (typeof value === "string") {
      return (
        <div key={key}>
          <label className="label text-xs">{label}</label>
          <input
            type="text"
            value={value}
            onChange={(e) => updateProp(key, e.target.value)}
            className="input text-xs py-2"
          />
        </div>
      );
    }

    return null;
  }

  return (
    <div className="w-64 flex flex-col flex-shrink-0"
      style={{ backgroundColor: "var(--bg-card)", borderLeft: "1px solid var(--border)" }}>

      {/* Header */}
      <div className="px-4 py-3 flex items-center justify-between flex-shrink-0"
        style={{ borderBottom: "1px solid var(--border)" }}>
        <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>
          {name}
        </p>
        {isDeletable && (
          <button
            type="button"
            onClick={() => actions.delete(id)}
            className="text-xs px-2 py-1 rounded-lg transition-all hover:bg-red-50 hover:text-red-500"
            style={{ color: "var(--text-faint)" }}
          >
            🗑️ Supprimer
          </button>
        )}
      </div>

      {/* Fields */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {props && Object.entries(props).map(([key, value]) => renderField(key, value))}
      </div>
    </div>
  );
}
