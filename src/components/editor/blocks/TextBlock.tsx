"use client";
import { useNode } from "@craftjs/core";

interface Props {
  content?: string;
  fontSize?: string;
  fontWeight?: string;
  textAlign?: string;
  color?: string;
  bgColor?: string;
}

export function TextBlock({
  content = "Écrivez votre texte ici...",
  fontSize = "16",
  fontWeight = "normal",
  textAlign = "left",
  color = "#1E293B",
  bgColor = "transparent",
}: Props) {
  const { connectors: { connect, drag } } = useNode();
  return (
    <div
      ref={(ref) => { if (ref) connect(drag(ref)); }}
      className="cursor-move w-full px-4 py-3 rounded-xl"
      style={{ backgroundColor: bgColor }}
    >
      <p
        style={{
          fontSize: `${fontSize}px`,
          fontWeight,
          textAlign: textAlign as "left" | "center" | "right",
          color,
          lineHeight: 1.7,
          whiteSpace: "pre-line",
        }}
      >
        {content}
      </p>
    </div>
  );
}

TextBlock.craft = {
  displayName: "Texte",
  props: {
    content: "Écrivez votre texte ici...",
    fontSize: "16",
    fontWeight: "normal",
    textAlign: "left",
    color: "#1E293B",
    bgColor: "transparent",
  },
};
