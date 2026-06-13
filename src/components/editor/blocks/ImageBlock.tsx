"use client";
import { useNode } from "@craftjs/core";

interface Props {
  src?: string;
  caption?: string;
  rounded?: boolean;
  fullWidth?: boolean;
}

export function ImageBlock({ src = "", caption = "", rounded = true, fullWidth = true }: Props) {
  const { connectors: { connect, drag } } = useNode();
  return (
    <div ref={(ref) => { if (ref) connect(drag(ref)); }} className="cursor-move w-full">
      {src ? (
        <div className={`overflow-hidden ${rounded ? "rounded-2xl" : ""} ${fullWidth ? "w-full" : "w-auto"}`}>
          <img src={src} alt={caption} className="w-full object-cover" />
        </div>
      ) : (
        <div className={`w-full flex items-center justify-center py-16 ${rounded ? "rounded-2xl" : ""}`}
          style={{ backgroundColor: "color-mix(in srgb, var(--border) 40%, transparent)", border: "2px dashed var(--border)" }}>
          <div className="text-center">
            <p className="text-3xl mb-2">🖼️</p>
            <p className="text-sm" style={{ color: "var(--text-faint)" }}>Colle une URL d&apos;image</p>
          </div>
        </div>
      )}
      {caption && (
        <p className="text-xs text-center mt-2" style={{ color: "var(--text-faint)" }}>{caption}</p>
      )}
    </div>
  );
}

ImageBlock.craft = {
  displayName: "Image",
  props: { src: "", caption: "", rounded: true, fullWidth: true },
};
