"use client";
import { useNode } from "@craftjs/core";

interface Props {
  color?: string;
  thickness?: number;
  margin?: number;
  style?: string;
}

export function DividerBlock({ color = "#E2E8F0", thickness = 1, margin = 16, style: lineStyle = "solid" }: Props) {
  const { connectors: { connect, drag } } = useNode();
  return (
    <div ref={(ref) => { if (ref) connect(drag(ref)); }} className="cursor-move w-full"
      style={{ paddingTop: margin, paddingBottom: margin }}>
      <hr style={{ borderTop: `${thickness}px ${lineStyle} ${color}`, borderBottom: "none", borderLeft: "none", borderRight: "none" }} />
    </div>
  );
}

DividerBlock.craft = {
  displayName: "Séparateur",
  props: { color: "#E2E8F0", thickness: 1, margin: 16, style: "solid" },
};
