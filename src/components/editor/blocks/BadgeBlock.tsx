"use client";
import { useNode } from "@craftjs/core";
const DEFAULT_BADGES = ["🚚 Livraison rapide", "💰 Cash à la livraison", "✅ Qualité garantie", "🔄 Retour facile"];

export function BadgeBlock({ badges = DEFAULT_BADGES, bgColor = "#FFF7ED" }: { badges?: string[]; bgColor?: string }) {
  const { connectors: { connect, drag } } = useNode();
  return (
    <div ref={(ref) => { if (ref) connect(drag(ref)); }} style={{ backgroundColor: bgColor }} className="p-6 rounded-2xl cursor-move">
      <div className="grid grid-cols-2 gap-3">
        {badges.map((badge, i) => (
          <div key={i} className="flex items-center gap-2 bg-white rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 shadow-sm">{badge}</div>
        ))}
      </div>
    </div>
  );
}
BadgeBlock.craft = { displayName: "Badges de confiance", props: { badges: DEFAULT_BADGES, bgColor: "#FFF7ED" } };
