// components/notes/WhiteboardCanvas.tsx
"use client";

import dynamic from "next/dynamic";
// If you chose option A, keep this next line. If you chose B, remove it.
// import "@excalidraw/excalidraw/dist/excalidraw.css";

const Excalidraw = dynamic(
  () => import("@excalidraw/excalidraw").then((m) => m.Excalidraw),
  { ssr: false }
);

export default function WhiteboardCanvas({ height = 560 }: { height?: number }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white ring-1 ring-slate-200">
      {/* Excalidraw fills 100% of parent; give it a height */}
      <div className="relative w-full" style={{ height }}>
        <Excalidraw />
      </div>
    </div>
  );
}
