
"use client";

import { useState } from "react";
import { LuPencil, LuTrash2 } from "react-icons/lu";

export default function Flashcard({
  front,
  back,
  onEdit,
  onDelete,
}: {
  front: string;
  back: string;
  onEdit?: () => void;
  onDelete?: () => void;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* behind shadow card */}
      <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl bg-slate-200/60" />
      {/* main card */}
      <div className="relative rounded-2xl bg-white p-5 shadow ring-1 ring-slate-200">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-lg font-semibold text-slate-800">
            {flipped ? "Answer" : "Question"}
          </p>
          <div className="flex items-center gap-3 text-slate-400">
            <button onClick={onEdit} className="rounded p-1 hover:bg-slate-100">
              <LuPencil size={18} />
            </button>
            <button onClick={onDelete} className="rounded p-1 hover:bg-slate-100">
              <LuTrash2 size={18} />
            </button>
          </div>
        </div>

        <div className="flex min-h-[320px] items-center justify-center px-4 text-center">
          <p className="text-xl font-medium text-slate-500">
            {flipped ? back : front}
          </p>
        </div>

        <div className="mt-4 flex justify-center">
          <button
            onClick={() => setFlipped((v) => !v)}
            className="rounded-xl bg-sky-600 px-4 py-2 text-white hover:bg-sky-700"
          >
            Flip
          </button>
        </div>
      </div>
    </div>
  );
}
