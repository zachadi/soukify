"use client";
import { useState, useEffect } from "react";
import { MOROCCAN_CITIES } from "@/lib/utils";

type BlockData = { type: { resolvedName: string }; props: Record<string, unknown>; nodes?: string[] };
type PageConfig = { ROOT: BlockData; [key: string]: BlockData };

function HeroRenderer({ props }: { props: Record<string, unknown> }) {
  const images = (props.images as string[]) || [];
  const [active, setActive] = useState(0);
  return (
    <div style={{ backgroundColor: props.bgColor as string || "#fff" }} className="p-4 sm:p-6 w-full">
      {props.badge && <span className="inline-block bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">{props.badge as string}</span>}
      <div className="w-full aspect-square rounded-xl overflow-hidden mb-3 bg-slate-100">
        {images[active] ? <img src={images[active]} alt="" className="w-full h-full object-cover" />
          : <div className="w-full h-full flex items-center justify-center"><span className="text-slate-400">Image produit</span></div>}
      </div>
      {images.length > 1 && (
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button key={i} onClick={() => setActive(i)}
              className={`flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${i === active ? "border-orange-500" : "border-transparent opacity-60"}`}>
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
      <h1 className="text-2xl font-bold mb-2" style={{ color: "var(--text)" }}>{props.title as string}</h1>
      <p className="text-3xl font-extrabold" style={{ color: "var(--orange)" }}>{(props.price as number || 0).toLocaleString("fr-MA")} MAD</p>
    </div>
  );
}

function TextRenderer({ props }: { props: Record<string, unknown> }) {
  return (
    <div className="w-full px-4 py-3" style={{ backgroundColor: props.bgColor as string || "transparent" }}>
      <p style={{
        fontSize: `${props.fontSize || 16}px`,
        fontWeight: props.fontWeight as string || "normal",
        textAlign: (props.textAlign as "left" | "center" | "right") || "left",
        color: props.color as string || "var(--text)",
        lineHeight: 1.7,
        whiteSpace: "pre-line",
      }}>{props.content as string}</p>
    </div>
  );
}

function ImageRenderer({ props }: { props: Record<string, unknown> }) {
  return (
    <div className="w-full">
      {props.src ? (
        <div className={`w-full overflow-hidden ${props.rounded ? "rounded-2xl" : ""}`}>
          <img src={props.src as string} alt={props.caption as string || ""} className="w-full object-cover" />
        </div>
      ) : null}
      {props.caption && <p className="text-xs text-center mt-2" style={{ color: "var(--text-faint)" }}>{props.caption as string}</p>}
    </div>
  );
}

function DividerRenderer({ props }: { props: Record<string, unknown> }) {
  return (
    <div style={{ paddingTop: `${props.margin || 16}px`, paddingBottom: `${props.margin || 16}px` }} className="w-full">
      <hr style={{ borderTop: `${props.thickness || 1}px ${props.style || "solid"} ${props.color || "#E2E8F0"}`, border: "none", borderTopStyle: (props.style as "solid" | "dashed" | "dotted") || "solid", borderTopWidth: `${props.thickness || 1}px`, borderTopColor: props.color as string || "#E2E8F0" }} />
    </div>
  );
}

function VideoRenderer({ props }: { props: Record<string, unknown> }) {
  const url = props.url as string || "";
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
  const youtubeId = match ? match[1] : null;
  return (
    <div className="w-full">
      {props.title && <p className="font-bold text-base mb-3 px-4" style={{ color: "var(--text)" }}>{props.title as string}</p>}
      {youtubeId ? (
        <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
          <iframe className="absolute inset-0 w-full h-full rounded-xl"
            src={`https://www.youtube.com/embed/${youtubeId}`} allowFullScreen />
        </div>
      ) : null}
    </div>
  );
}

function ReviewsRenderer({ props }: { props: Record<string, unknown> }) {
  const reviews = (props.reviews as { name: string; rating: number; text: string }[]) || [];
  return (
    <div className="w-full p-4 sm:p-5 rounded-2xl" style={{ backgroundColor: props.bgColor as string || "#F8FAFC" }}>
      <h2 className="font-bold text-lg mb-4" style={{ color: "var(--text)" }}>{props.title as string || "Avis clients"}</h2>
      <div className="space-y-3">
        {reviews.map((r, i) => (
          <div key={i} className="p-4 rounded-xl" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
            <div className="flex items-center justify-between mb-1">
              <p className="font-semibold text-sm" style={{ color: "var(--text)" }}>{r.name}</p>
              <div className="flex">{[...Array(5)].map((_, j) => <span key={j} className={`text-sm ${j < r.rating ? "text-yellow-400" : "text-gray-300"}`}>★</span>)}</div>
            </div>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CountdownRenderer({ props }: { props: Record<string, unknown> }) {
  const [time, setTime] = useState({ h: props.hours as number || 24, m: 0, s: 0 });
  useEffect(() => {
    const end = Date.now() + (props.hours as number || 24) * 3600 * 1000;
    const t = setInterval(() => {
      const diff = Math.max(0, end - Date.now());
      setTime({ h: Math.floor(diff / 3600000), m: Math.floor((diff % 3600000) / 60000), s: Math.floor((diff % 60000) / 1000) });
    }, 1000);
    return () => clearInterval(t);
  }, [props.hours]);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="w-full p-5 rounded-2xl text-center" style={{ backgroundColor: props.bgColor as string || "#FFF7ED" }}>
      <p className="font-bold text-sm mb-3" style={{ color: props.textColor as string || "#EA6C0A" }}>{props.title as string}</p>
      <div className="flex items-center justify-center gap-2">
        {[["h", time.h], ["m", time.m], ["s", time.s]].map(([label, val]) => (
          <div key={label as string} className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-xl flex items-center justify-center font-extrabold text-2xl text-white"
              style={{ backgroundColor: props.textColor as string || "#EA6C0A" }}>{pad(val as number)}</div>
            <p className="text-xs mt-1 font-medium" style={{ color: props.textColor as string || "#EA6C0A" }}>{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function BadgeRenderer({ props }: { props: Record<string, unknown> }) {
  return (
    <div style={{ backgroundColor: props.bgColor as string || "#FFF7ED" }} className="p-4 sm:p-6 w-full rounded-2xl">
      <div className="grid grid-cols-2 gap-3">
        {(props.badges as string[] || []).map((b, i) => (
          <div key={i} className="flex items-center gap-2 bg-white rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 shadow-sm">{b}</div>
        ))}
      </div>
    </div>
  );
}

function DescriptionRenderer({ props }: { props: Record<string, unknown> }) {
  return (
    <div style={{ backgroundColor: props.bgColor as string || "#F8FAFC" }} className="p-4 sm:p-6 w-full rounded-2xl">
      <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text)" }}>Description</h2>
      <p className="leading-relaxed whitespace-pre-line text-sm sm:text-base" style={{ color: "var(--text-muted)" }}>{props.content as string}</p>
    </div>
  );
}

function CODFormRenderer({ props, storeId }: { props: Record<string, unknown>; storeId: string }) {
  const [form, setForm] = useState({ fullName: "", phone: "", city: "", address: "", quantity: 1, note: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, storeId }),
    });
    if (res.ok) setSuccess(true);
    else setError("Une erreur s'est produite. Réessayez.");
    setLoading(false);
  }

  if (success) return (
    <div className="p-6 rounded-2xl bg-green-50 border-2 border-green-200 text-center w-full">
      <div className="text-5xl mb-3">✅</div>
      <h3 className="text-xl font-bold text-green-800 mb-2">Commande confirmée !</h3>
      <p className="text-green-600">On vous contacte bientôt pour confirmer la livraison.</p>
      <p className="text-green-600 text-sm mt-1">سنتصل بك قريباً لتأكيد التوصيل</p>
    </div>
  );

  return (
    <div className="p-4 sm:p-6 rounded-2xl bg-white border-2 border-green-200 w-full">
      <h2 className="text-lg font-bold mb-4" style={{ color: "var(--text)" }}>{props.title as string || "Passer ma commande"}</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input required placeholder="Nom complet / الاسم الكامل" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="input" />
        <input required type="tel" placeholder="Téléphone / الهاتف" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input" />
        <select required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input">
          <option value="">Ville / المدينة</option>
          {MOROCCAN_CITIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input required placeholder="Adresse complète / العنوان الكامل" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="input" />
        <div className="flex gap-3">
          <input type="number" min={1} max={99} value={form.quantity} onChange={(e) => setForm({ ...form, quantity: parseInt(e.target.value) })} className="input w-24 text-center" />
          <input placeholder="Note (optionnel)" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="input flex-1" />
        </div>
        {error && <p className="text-red-500 text-sm bg-red-50 px-4 py-2 rounded-lg">{error}</p>}
        <button type="submit" disabled={loading}
          style={{ backgroundColor: props.buttonColor as string || "#16A34A" }}
          className="w-full py-4 rounded-xl text-white font-bold text-lg transition-opacity hover:opacity-90">
          {loading ? "Envoi..." : props.buttonText as string || "Commander maintenant"}
        </button>
      </form>
    </div>
  );
}

const RENDERERS: Record<string, React.ComponentType<{ props: Record<string, unknown>; storeId: string }>> = {
  HeroBlock:        ({ props }) => <HeroRenderer props={props} />,
  DescriptionBlock: ({ props }) => <DescriptionRenderer props={props} />,
  BadgeBlock:       ({ props }) => <BadgeRenderer props={props} />,
  CODFormBlock:     ({ props, storeId }) => <CODFormRenderer props={props} storeId={storeId} />,
  ImageBlock:       ({ props }) => <ImageRenderer props={props} />,
  TextBlock:        ({ props }) => <TextRenderer props={props} />,
  DividerBlock:     ({ props }) => <DividerRenderer props={props} />,
  VideoBlock:       ({ props }) => <VideoRenderer props={props} />,
  ReviewsBlock:     ({ props }) => <ReviewsRenderer props={props} />,
  CountdownBlock:   ({ props }) => <CountdownRenderer props={props} />,
};

export function BlockRenderer({ pageConfig, storeId }: { pageConfig: PageConfig; storeId: string }) {
  function renderNode(nodeId: string): React.ReactNode {
    const node = pageConfig[nodeId];
    if (!node) return null;
    const blockName = node.type?.resolvedName;
    const children = node.nodes?.map((id) => <div key={id}>{renderNode(id)}</div>);
    if (blockName === "Container") return (
      <div className="w-full min-h-screen" style={{ backgroundColor: node.props?.bgColor as string || "#FAFAF9" }}>
        {children}
      </div>
    );
    const Renderer = RENDERERS[blockName];
    if (Renderer) return <Renderer props={node.props} storeId={storeId} />;
    return <>{children}</>;
  }
  return <div className="w-full">{renderNode("ROOT")}</div>;
}
