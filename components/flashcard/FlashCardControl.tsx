
"use client";

import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

export default function FlashcardControls({
  index,
  count,
  onPrev,
  onNext,
}: {
  index: number; // 0-based
  count: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  return (
    <div className="mx-auto mt-4 flex max-w-xl items-center justify-between px-2 text-white/90">
      <button
        aria-label="Previous"
        onClick={onPrev}
        className="rounded-full p-2 hover:bg-white/20"
      >
        <LuChevronLeft size={22} />
      </button>
      <div className="text-sm">{index + 1} / {count}</div>
      <button
        aria-label="Next"
        onClick={onNext}
        className="rounded-full p-2 hover:bg-white/20"
      >
        <LuChevronRight size={22} />
      </button>
    </div>
  );
}
