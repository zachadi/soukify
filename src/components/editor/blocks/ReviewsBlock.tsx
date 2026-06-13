"use client";
import { useNode } from "@craftjs/core";

interface Review { name: string; rating: number; text: string; }

const DEFAULT_REVIEWS: Review[] = [
  { name: "Fatima K.", rating: 5, text: "Produit excellent, livraison rapide !" },
  { name: "Mehdi B.", rating: 5, text: "Très satisfait, je recommande vivement." },
  { name: "Sara M.", rating: 4, text: "Bonne qualité, conforme à la description." },
];

interface Props { reviews?: Review[]; title?: string; bgColor?: string; }

export function ReviewsBlock({ reviews = DEFAULT_REVIEWS, title = "Avis clients", bgColor = "#F8FAFC" }: Props) {
  const { connectors: { connect, drag } } = useNode();
  return (
    <div ref={(ref) => { if (ref) connect(drag(ref)); }}
      className="cursor-move w-full p-5 rounded-2xl"
      style={{ backgroundColor: bgColor }}>
      <h2 className="font-bold text-lg mb-4" style={{ color: "var(--text)" }}>{title}</h2>
      <div className="space-y-3">
        {reviews.map((r, i) => (
          <div key={i} className="p-4 rounded-xl" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border)" }}>
            <div className="flex items-center justify-between mb-1">
              <p className="font-semibold text-sm" style={{ color: "var(--text)" }}>{r.name}</p>
              <div className="flex">{[...Array(5)].map((_, j) => (
                <span key={j} className={`text-sm ${j < r.rating ? "text-yellow-400" : "text-gray-300"}`}>★</span>
              ))}</div>
            </div>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

ReviewsBlock.craft = {
  displayName: "Avis clients",
  props: { reviews: DEFAULT_REVIEWS, title: "Avis clients", bgColor: "#F8FAFC" },
};
