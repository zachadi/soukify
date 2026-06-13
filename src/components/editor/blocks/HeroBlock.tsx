"use client";
import { useNode } from "@craftjs/core";
import { useState } from "react";

interface HeroBlockProps {
  title?: string;
  price?: number;
  images?: string[];
  bgColor?: string;
  badge?: string;
}

export function HeroBlock({
  title = "Nom du produit",
  price = 199,
  images = [],
  bgColor = "#ffffff",
  badge = "🔥 Offre limitée",
}: HeroBlockProps) {
  const { connectors: { connect, drag } } = useNode();
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div ref={(ref) => { if (ref) connect(drag(ref)); }}
      style={{ backgroundColor: bgColor }}
      className="p-6 rounded-2xl cursor-move">
      {badge && (
        <span className="inline-block bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
          {badge}
        </span>
      )}

      {/* Main image */}
      <div className="w-full aspect-square rounded-xl overflow-hidden mb-3 bg-slate-100">
        {images && images[activeImg] ? (
          <img src={images[activeImg]} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-slate-400 text-sm">Image produit</span>
          </div>
        )}
      </div>

      {/* Thumbnail strip */}
      {images && images.length > 1 && (
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveImg(i)}
              className={`flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                i === activeImg ? "border-orange-500" : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <h1 className="text-2xl font-bold text-slate-800 mb-2">{title}</h1>
      <p className="text-3xl font-extrabold text-orange-500">
        {price.toLocaleString("fr-MA")} MAD
      </p>
    </div>
  );
}

HeroBlock.craft = {
  displayName: "Héro Produit",
  props: { title: "Nom du produit", price: 199, images: [], bgColor: "#ffffff", badge: "🔥 Offre limitée" },
};
