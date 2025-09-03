
// components/flashcards/FlipToggle.tsx
"use client";

import { useId } from "react";

export default function FlipToggle({
  showBack,
  onChange,
}: {
  showBack: boolean;
  onChange: (back: boolean) => void;
}) {
  const id = useId();

  return (
    <div className="inline-flex items-center gap-3">
      <label htmlFor={id} className={`text-base font-semibold ${!showBack ? "text-white" : "text-white/70"}`}>
        Front
      </label>

      <button
        id={id}
        type="button"
        onClick={() => onChange(!showBack)}
        className={`relative h-8 w-16 rounded-full transition-colors ${
          showBack ? "bg-white/60" : "bg-white/80"
        }`}
      >
        <span
          className={`absolute top-1 left-1 h-6 w-6 rounded-full bg-sky-700 transition-transform ${
            showBack ? "translate-x-8" : "translate-x-0"
          }`}
        />
      </button>

      <span className={`text-base font-semibold ${showBack ? "text-white" : "text-white/70"}`}>
        Back
      </span>
    </div>
  );
}
