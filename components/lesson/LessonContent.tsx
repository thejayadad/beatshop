"use client";

import { useState } from "react";
import ResourceTabs from "@/components/lesson/ResourceTabs";
import NotesPanel from "@/components/notes/NotesPanel";
import { LuPlus } from "react-icons/lu";
import type { Flashcard as TFlashcard } from "@/lib/types";
import FlashcardStack from "../flashcard/FlashCardStack";
import AddFlashcardModal, { NewCard } from "../flashcard/AddFlashCardModal";

export default function LessonContent({
  counts,
  cards: initialCards,
}: {
  counts: { flashcards: number; notes: number };
  cards: TFlashcard[];
}) {
  const [tab, setTab] = useState<"flashcards" | "notes">("flashcards");
  const [cards, setCards] = useState<TFlashcard[]>(initialCards);
  const [open, setOpen] = useState(false);

  const addCard = (c: NewCard) => {
    // append to stack
    setCards((prev) => [...prev, { id: c.id, front: c.front, back: c.back }]);
  };

  return (
    <>
      {/* Sidebar (md+) */}
      <div className="hidden md:block">
        <ResourceTabs
          active={tab}
          counts={{ flashcards: cards.length, notes: counts.notes }}
          onChange={setTab}
        />
      </div>

      {/* Main column */}
      <div className="md:col-start-2">
        {/* Top row: mobile tabs + new button */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          {/* Mobile tabs */}
          <div className="grid w-full max-w-xs grid-cols-2 gap-3 md:hidden">
            <button
              onClick={() => setTab("flashcards")}
              className={`rounded-xl px-4 py-2 text-sm font-medium ${
                tab === "flashcards" ? "bg-white text-sky-700" : "bg-white/60 text-slate-700"
              }`}
            >
              Flashcards ({cards.length})
            </button>
            <button
              onClick={() => setTab("notes")}
              className={`rounded-xl px-4 py-2 text-sm font-medium ${
                tab === "notes" ? "bg-white text-sky-700" : "bg-white/60 text-slate-700"
              }`}
            >
              Notes ({counts.notes})
            </button>
          </div>

          {/* New flashcard button (white pill, colored icon) */}
          {tab === "flashcards" && (
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-slate-700 shadow hover:bg-slate-50"
            >
              <LuPlus className="text-yellow-500" size={18} />
              <span className="hidden md:inline">New Flashcard</span>
            </button>
          )}
        </div>

        {tab === "flashcards" ? <FlashcardStack cards={cards} /> : <NotesPanel />}

        {/* Modal */}
        <AddFlashcardModal open={open} onClose={() => setOpen(false)} onCreate={addCard} />
      </div>
    </>
  );
}
