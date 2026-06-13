"use client";
import { Editor, Frame, Element, useEditor } from "@craftjs/core";
import { useState } from "react";
import { Container } from "./blocks/Container";
import { HeroBlock } from "./blocks/HeroBlock";
import { DescriptionBlock } from "./blocks/DescriptionBlock";
import { BadgeBlock } from "./blocks/BadgeBlock";
import { CODFormBlock } from "./blocks/CODFormBlock";
import { ImageBlock } from "./blocks/ImageBlock";
import { TextBlock } from "./blocks/TextBlock";
import { DividerBlock } from "./blocks/DividerBlock";
import { VideoBlock } from "./blocks/VideoBlock";
import { ReviewsBlock } from "./blocks/ReviewsBlock";
import { CountdownBlock } from "./blocks/CountdownBlock";
import { Toolbox } from "./panels/Toolbox";
import { SettingsPanel } from "./panels/SettingsPanel";

const RESOLVER = {
  Container, HeroBlock, DescriptionBlock, BadgeBlock, CODFormBlock,
  ImageBlock, TextBlock, DividerBlock, VideoBlock, ReviewsBlock, CountdownBlock,
};

type ViewMode = "mobile" | "tablet" | "desktop";

const VIEW_WIDTHS: Record<ViewMode, string> = {
  mobile:  "390px",
  tablet:  "768px",
  desktop: "100%",
};

function EditorTopbar({ onSave, saving, view, setView }: {
  onSave: (json: string) => void;
  saving: boolean;
  view: ViewMode;
  setView: (v: ViewMode) => void;
}) {
  const { actions, query } = useEditor();

  return (
    <div className="h-14 flex items-center justify-between px-4 gap-3 flex-shrink-0"
      style={{ backgroundColor: "var(--bg-card)", borderBottom: "1px solid var(--border)" }}>

      {/* Left — logo */}
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: "var(--orange)" }}>
          <span className="text-white font-bold text-sm">S</span>
        </div>
        <span className="font-bold text-sm hidden sm:block" style={{ color: "var(--text)" }}>Éditeur</span>
      </div>

      {/* Center — viewport toggle */}
      <div className="flex items-center gap-1 p-1 rounded-xl" style={{ backgroundColor: "color-mix(in srgb, var(--border) 40%, transparent)" }}>
        {(["mobile", "tablet", "desktop"] as ViewMode[]).map((v) => (
          <button key={v} onClick={() => setView(v)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
            style={{
              backgroundColor: view === v ? "var(--orange)" : "transparent",
              color: view === v ? "white" : "var(--text-muted)",
            }}>
            {v === "mobile" ? "📱" : v === "tablet" ? "📟" : "🖥️"}
            <span className="ml-1 hidden sm:inline capitalize">{v}</span>
          </button>
        ))}
      </div>

      {/* Right — actions */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <button onClick={() => actions.history.undo()}
          className="p-2 rounded-lg text-sm transition-colors hidden sm:block"
          style={{ color: "var(--text-muted)" }} title="Annuler">↩</button>
        <button onClick={() => actions.history.redo()}
          className="p-2 rounded-lg text-sm transition-colors hidden sm:block"
          style={{ color: "var(--text-muted)" }} title="Refaire">↪</button>
        <button onClick={() => onSave(query.serialize())} disabled={saving}
          className="btn-primary py-2 px-4 text-sm">
          {saving ? "..." : "💾 Sauvegarder"}
        </button>
      </div>
    </div>
  );
}

interface PageEditorProps {
  initialConfig?: string | null;
  productName?: string;
  productPrice?: number;
  productImage?: string;
  onSave: (json: string) => Promise<void>;
}

export function PageEditor({ initialConfig, productName = "Mon produit", productPrice = 199, productImage = "", onSave }: PageEditorProps) {
  const [saving, setSaving] = useState(false);
  const [view, setView] = useState<ViewMode>("mobile");

  async function handleSave(json: string) {
    setSaving(true);
    await onSave(json);
    setSaving(false);
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden" style={{ backgroundColor: "var(--bg)" }}>
      <Editor resolver={RESOLVER}>
        <EditorTopbar onSave={handleSave} saving={saving} view={view} setView={setView} />

        <div className="flex flex-1 overflow-hidden">
          <Toolbox />

          {/* Canvas area */}
          <div className="flex-1 overflow-auto p-4 sm:p-6"
            style={{ backgroundColor: "color-mix(in srgb, var(--border) 20%, transparent)" }}>

            {/* Viewport frame */}
            <div
              className="mx-auto transition-all duration-300 shadow-2xl rounded-2xl overflow-hidden"
              style={{
                width: VIEW_WIDTHS[view],
                maxWidth: "100%",
                minHeight: "600px",
                backgroundColor: "var(--bg-card)",
              }}
            >
              <Frame data={initialConfig || undefined}>
                <Element is={Container} canvas>
                  <HeroBlock title={productName} price={productPrice} images={productImage ? [productImage] : []} />
                  <DescriptionBlock />
                  <BadgeBlock />
                  <CODFormBlock />
                </Element>
              </Frame>
            </div>

            {/* Viewport label */}
            <p className="text-center mt-3 text-xs" style={{ color: "var(--text-faint)" }}>
              {view === "mobile" ? "📱 390px" : view === "tablet" ? "📟 768px" : "🖥️ Pleine largeur"}
            </p>
          </div>

          <SettingsPanel />
        </div>
      </Editor>
    </div>
  );
}
