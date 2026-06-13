"use client";
import { useNode } from "@craftjs/core";

interface Props {
  url?: string;
  title?: string;
}

function getYoutubeId(url: string) {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
  return match ? match[1] : null;
}

export function VideoBlock({ url = "", title = "Vidéo produit" }: Props) {
  const { connectors: { connect, drag } } = useNode();
  const youtubeId = url ? getYoutubeId(url) : null;

  return (
    <div ref={(ref) => { if (ref) connect(drag(ref)); }} className="cursor-move w-full">
      {title && <p className="font-bold text-base mb-3" style={{ color: "var(--text)" }}>{title}</p>}
      {youtubeId ? (
        <div className="relative w-full rounded-2xl overflow-hidden" style={{ paddingBottom: "56.25%" }}>
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${youtubeId}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="w-full rounded-2xl flex items-center justify-center py-16"
          style={{ backgroundColor: "color-mix(in srgb, var(--border) 40%, transparent)", border: "2px dashed var(--border)" }}>
          <div className="text-center">
            <p className="text-3xl mb-2">▶️</p>
            <p className="text-sm" style={{ color: "var(--text-faint)" }}>Colle un lien YouTube</p>
          </div>
        </div>
      )}
    </div>
  );
}

VideoBlock.craft = {
  displayName: "Vidéo YouTube",
  props: { url: "", title: "Vidéo produit" },
};
