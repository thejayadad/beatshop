
"use client";

import { useState } from "react";
import { LuType, LuSpellCheck } from "react-icons/lu";

export type FlashcardFormValues = {
  type: "text" | "spelling";
  front: string;
  back: string;
};

export default function FlashcardForm({
  initial,
  action,           // server action bound with (classId, lessonId[, flashcardId])
  submitLabel,
}: {
  initial?: Partial<FlashcardFormValues>;
  action: (formData: FormData) => void;
  submitLabel?: string;
}) {
  const [type, setType] = useState<"text" | "spelling">(initial?.type ?? "text");

  return (
    <form action={action} className="mx-auto w-full max-w-2xl space-y-5 rounded-2xl bg-white p-6 shadow ring-1 ring-slate-200">
      {/* Type selector */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">Type</label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setType("text")}
            className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${
              type === "text" ? "border-sky-500 bg-sky-50 text-sky-700" : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            <LuType /> Text
          </button>
          <button
            type="button"
            onClick={() => setType("spelling")}
            className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${
              type === "spelling" ? "border-sky-500 bg-sky-50 text-sky-700" : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            <LuSpellCheck /> Spelling
          </button>
        </div>
        <input type="hidden" name="type" value={type} />
      </div>

      {/* Front (Question / Prompt) */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          {type === "spelling" ? "Prompt" : "Front (Question)"}
        </label>
        <input
          name="front"
          defaultValue={initial?.front ?? ""}
          required
          className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-300"
          placeholder={type === "spelling" ? "e.g., Type the word you hear" : "e.g., Favorite Football Team"}
        />
      </div>

      {/* Back (Answer / Expected word) */}
      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">
          {type === "spelling" ? "Expected Spelling" : "Back (Answer)"}
        </label>
        <input
          name="back"
          defaultValue={initial?.back ?? ""}
          required
          className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring-2 focus:ring-sky-300"
          placeholder={type === "spelling" ? "e.g., accommodate" : "e.g., Detroit Lions"}
        />
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="rounded-xl bg-sky-600 px-4 py-2 font-medium text-white hover:bg-sky-700"
        >
          {submitLabel ?? "Save Flashcard"}
        </button>
      </div>
    </form>
  );
}
