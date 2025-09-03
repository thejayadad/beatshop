// components/flashcards/FlashcardStack.tsx
"use client";

import { useState } from "react";

import type { Flashcard as TFlashcard } from "@/lib/types";
import FlippableCard from "./FlashCardFlip";
import FlashcardControls from "./FlashCardControl";

export default function FlashcardStack({ cards }: { cards: TFlashcard[] }) {
  const [i, setI] = useState(0);
  const current = cards[i];

  const prev = () => setI((v) => (v === 0 ? cards.length - 1 : v - 1));
  const next = () => setI((v) => (v + 1) % cards.length);

  if (!cards.length) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-2xl bg-white p-8 text-center shadow ring-1 ring-slate-200">
        <p className="text-slate-700">No flashcards yet.</p>
        <p className="text-sm text-slate-500">Create your first one to get started.</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* swap old <Flashcard> with new animated FlippableCard */}
      <FlippableCard front={current.front} back={current.back} />

      <FlashcardControls index={i} count={cards.length} onPrev={prev} onNext={next} />
    </div>
  );
}
