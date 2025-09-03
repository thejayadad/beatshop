
// components/flashcards/FlippableCard.tsx
"use client";

import { useState } from "react";
import FlipToggle from "./FlipToggle";
import { LuPencil, LuTrash2 } from "react-icons/lu";

export default function FlippableCard({
  front,
  back,
}: {
  front: string;
  back: string;
}) {
  const [showBack, setShowBack] = useState(false);

  return (
    <div className="mx-auto w-full max-w-xl">
      {/* Top controls: Front/Back toggle */}
      <div className="mb-3 flex items-center justify-center">
        <FlipToggle showBack={showBack} onChange={setShowBack} />
      </div>

      {/* Shadow “stack” behind */}
      <div className="relative mx-auto w-full [perspective:1200px]">
        <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl bg-slate-300/60" />

        {/* 3D flip container */}
        <div
          className={`relative h-[420px] w-full rounded-2xl transition-transform duration-500 [transform-style:preserve-3d] ${
            showBack ? "[transform:rotateY(180deg)]" : ""
          }`}
        >
          {/* FRONT */}
          <div className="absolute inset-0 rounded-2xl bg-white p-5 shadow ring-1 ring-slate-200 [backface-visibility:hidden]">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-lg font-semibold text-slate-800">Question</p>
              <div className="flex items-center gap-3 text-slate-400">
                <button className="rounded p-1 hover:bg-slate-100" aria-label="Edit front">
                  <LuPencil size={18} />
                </button>
                <button className="rounded p-1 hover:bg-slate-100" aria-label="Delete">
                  <LuTrash2 size={18} />
                </button>
              </div>
            </div>

            <div className="flex h-[320px] items-center justify-center px-4 text-center">
              <p className="text-xl font-medium text-slate-500">{front}</p>
            </div>
          </div>

          {/* BACK */}
          <div className="absolute inset-0 rounded-2xl bg-white p-5 shadow ring-1 ring-slate-200 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-lg font-semibold text-slate-800">Answer</p>
              <div className="flex items-center gap-3 text-slate-400">
                <button className="rounded p-1 hover:bg-slate-100" aria-label="Edit back">
                  <LuPencil size={18} />
                </button>
                <button className="rounded p-1 hover:bg-slate-100" aria-label="Delete">
                  <LuTrash2 size={18} />
                </button>
              </div>
            </div>

            <div className="flex h-[320px] items-center justify-center px-4 text-center">
              <p className="text-xl font-medium text-slate-500">{back}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Optional: a small “Flip” button for accessibility */}
      <div className="mt-4 flex justify-center">
        <button
          onClick={() => setShowBack((v) => !v)}
          className="rounded-xl bg-sky-600 px-4 py-2 text-white hover:bg-sky-700"
        >
          Flip
        </button>
      </div>
    </div>
  );
}
