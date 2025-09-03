"use client";

import { useState } from "react";
import { LuType, LuSpellCheck, LuX } from "react-icons/lu";

export type NewCard = { id: string; type: "text" | "spelling"; front: string; back: string };

export default function AddFlashcardModal({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (card: NewCard) => void;
}) {
  const [type, setType] = useState<"text" | "spelling">("text");
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate({
      id: crypto.randomUUID(), // local-only id
      type,
      front: front.trim(),
      back: back.trim(),
    });
    setFront("");
    setBack("");
    setType("text");
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative z-[61] w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl ring-1 ring-slate-200">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-800">New Flashcard</h3>
          <button onClick={onClose} className="rounded p-2 hover:bg-slate-100" aria-label="Close">
            <LuX />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-5">
          {/* Type */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Type</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setType("text")}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${
                  type === "text"
                    ? "border-sky-500 bg-sky-50 text-sky-700"
                    : "border-slate-200 hover:bg-slate-50"
                }`}
              >
                <LuType /> Text
              </button>
              <button
                type="button"
                onClick={() => setType("spelling")}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${
                  type === "spelling"
                    ? "border-sky-500 bg-sky-50 text-sky-700"
                    : "border-slate-200 hover:bg-slate-50"
                }`}
              >
                <LuSpellCheck /> Spelling
              </button>
            </div>
          </div>

          {/* Front */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              {type === "spelling" ? "Prompt" : "Front (Question)"}
            </label>
            <input
              value={front}
              onChange={(e) => setFront(e.target.value)}
              required
              className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-300"
              placeholder={type === "spelling" ? "e.g., Type the word you hear" : "e.g., Favorite Football Team"}
            />
          </div>

          {/* Back */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              {type === "spelling" ? "Expected Spelling" : "Back (Answer)"}
            </label>
            <input
              value={back}
              onChange={(e) => setBack(e.target.value)}
              required
              className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-300"
              placeholder={type === "spelling" ? "e.g., accommodate" : "e.g., Detroit Lions"}
            />
          </div>

          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-300 px-4 py-2">
              Cancel
            </button>
            <button type="submit" className="rounded-xl bg-sky-600 px-4 py-2 font-medium text-white hover:bg-sky-700">
              Add Card
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
