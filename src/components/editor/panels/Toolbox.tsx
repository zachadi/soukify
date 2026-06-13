"use client";
import { useEditor } from "@craftjs/core";
import { HeroBlock } from "../blocks/HeroBlock";
import { DescriptionBlock } from "../blocks/DescriptionBlock";
import { BadgeBlock } from "../blocks/BadgeBlock";
import { ImageBlock } from "../blocks/ImageBlock";
import { TextBlock } from "../blocks/TextBlock";
import { DividerBlock } from "../blocks/DividerBlock";
import { VideoBlock } from "../blocks/VideoBlock";
import { ReviewsBlock } from "../blocks/ReviewsBlock";
import { CountdownBlock } from "../blocks/CountdownBlock";

const CATEGORIES = [
  {
    label: "Produit",
    blocks: [
      { label: "Héro Produit",    icon: "🖼️", component: HeroBlock },
      { label: "Description",     icon: "📝", component: DescriptionBlock },
      { label: "Badges confiance",icon: "✅", component: BadgeBlock },
    ],
  },
  {
    label: "Contenu",
    blocks: [
      { label: "Texte",           icon: "✍️", component: TextBlock },
      { label: "Image",           icon: "📸", component: ImageBlock },
      { label: "Vidéo YouTube",   icon: "▶️", component: VideoBlock },
      { label: "Séparateur",      icon: "➖", component: DividerBlock },
    ],
  },
  {
    label: "Conversion",
    blocks: [
      { label: "Avis clients",       icon: "⭐", component: ReviewsBlock },
      { label: "Compte à rebours",   icon: "⏰", component: CountdownBlock },
    ],
  },
];

export function Toolbox() {
  const { connectors } = useEditor();

  return (
    <div className="w-56 flex flex-col overflow-y-auto"
      style={{ backgroundColor: "var(--bg-card)", borderRight: "1px solid var(--border)" }}>

      <div className="px-4 py-3" style={{ borderBottom: "1px solid var(--border)" }}>
        <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>
          Blocs
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {CATEGORIES.map((cat) => (
          <div key={cat.label}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-2 px-1" style={{ color: "var(--text-faint)" }}>
              {cat.label}
            </p>
            <div className="space-y-1.5">
              {cat.blocks.map((block) => (
                <div
                  key={block.label}
                  ref={(ref) => { if (ref) connectors.create(ref, <block.component />); }}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-grab active:cursor-grabbing transition-all text-sm font-medium"
                  style={{
                    backgroundColor: "color-mix(in srgb, var(--border) 30%, transparent)",
                    color: "var(--text-muted)",
                    border: "1px solid var(--border)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--orange)";
                    (e.currentTarget as HTMLElement).style.color = "var(--orange)";
                    (e.currentTarget as HTMLElement).style.backgroundColor = "color-mix(in srgb, var(--orange) 8%, transparent)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                    (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
                    (e.currentTarget as HTMLElement).style.backgroundColor = "color-mix(in srgb, var(--border) 30%, transparent)";
                  }}
                >
                  <span className="text-base">{block.icon}</span>
                  <span className="truncate">{block.label}</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* COD form fixed block */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider mb-2 px-1" style={{ color: "var(--text-faint)" }}>
            Formulaire
          </p>
          <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium"
            style={{ backgroundColor: "color-mix(in srgb, var(--green) 10%, transparent)", color: "var(--green)", border: "1px solid color-mix(in srgb, var(--green) 30%, transparent)" }}>
            <span className="text-base">📋</span>
            <div className="flex-1 min-w-0">
              <p className="truncate font-semibold">Formulaire COD</p>
              <p className="text-xs opacity-70">Toujours présent</p>
            </div>
            <span className="text-xs">🔒</span>
          </div>
        </div>
      </div>
    </div>
  );
}
