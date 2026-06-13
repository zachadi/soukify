"use client";
import { useNode } from "@craftjs/core";

export function Container({ children, bgColor = "#FAFAF9" }: { children?: React.ReactNode; bgColor?: string }) {
  const { connectors: { connect, drag } } = useNode();
  return (
    <div
      ref={(ref) => { if (ref) connect(drag(ref)); }}
      style={{ backgroundColor: bgColor, minHeight: "100vh" }}
      className="w-full"
    >
      {children}
    </div>
  );
}

Container.craft = {
  displayName: "Page",
  props: { bgColor: "#FAFAF9" },
  rules: { canDrag: () => false },
};
