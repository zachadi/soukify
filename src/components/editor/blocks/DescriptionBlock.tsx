"use client";
import { useNode } from "@craftjs/core";

export function DescriptionBlock({ content = "Décrivez votre produit ici...", bgColor = "#F8FAFC" }: { content?: string; bgColor?: string }) {
  const { connectors: { connect, drag } } = useNode();
  return (
    <div ref={(ref) => { if (ref) connect(drag(ref)); }} style={{ backgroundColor: bgColor }} className="p-6 rounded-2xl cursor-move">
      <h2 className="text-lg font-bold text-slate-800 mb-3">Description</h2>
      <p className="text-slate-600 leading-relaxed whitespace-pre-line">{content}</p>
    </div>
  );
}
DescriptionBlock.craft = { displayName: "Description", props: { content: "Décrivez votre produit ici...", bgColor: "#F8FAFC" } };
