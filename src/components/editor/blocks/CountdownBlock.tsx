"use client";
import { useNode } from "@craftjs/core";
import { useEffect, useState } from "react";

interface Props {
  title?: string;
  hours?: number;
  bgColor?: string;
  textColor?: string;
}

export function CountdownBlock({ title = "⏰ Offre expire dans", hours = 24, bgColor = "#FFF7ED", textColor = "#EA6C0A" }: Props) {
  const { connectors: { connect, drag } } = useNode();
  const [time, setTime] = useState({ h: hours, m: 0, s: 0 });

  useEffect(() => {
    const end = Date.now() + hours * 3600 * 1000;
    const timer = setInterval(() => {
      const diff = Math.max(0, end - Date.now());
      setTime({
        h: Math.floor(diff / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [hours]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div ref={(ref) => { if (ref) connect(drag(ref)); }}
      className="cursor-move w-full p-5 rounded-2xl text-center"
      style={{ backgroundColor: bgColor }}>
      <p className="font-bold text-sm mb-3" style={{ color: textColor }}>{title}</p>
      <div className="flex items-center justify-center gap-2">
        {[["h", time.h], ["m", time.m], ["s", time.s]].map(([label, val]) => (
          <div key={label as string} className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-xl flex items-center justify-center font-extrabold text-2xl text-white"
              style={{ backgroundColor: textColor }}>
              {pad(val as number)}
            </div>
            <p className="text-xs mt-1 font-medium" style={{ color: textColor }}>{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

CountdownBlock.craft = {
  displayName: "Compte à rebours",
  props: { title: "⏰ Offre expire dans", hours: 24, bgColor: "#FFF7ED", textColor: "#EA6C0A" },
};
