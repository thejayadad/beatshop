
"use client";

import { LuLayers, LuFileText } from "react-icons/lu";
import clsx from "clsx";

type TabKey = "flashcards" | "notes";
export default function ResourceTabs({
  active,
  counts,
  onChange,
}: {
  active: TabKey;
  counts: { flashcards: number; notes: number };
  onChange: (k: TabKey) => void;
}) {
  const base =
    "flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium";
  return (
    <aside className="w-full max-w-xs rounded-2xl bg-white p-4 shadow ring-1 ring-slate-200">
      <button
        className={clsx(
          base,
          active === "flashcards"
            ? "bg-sky-600 text-white"
            : "text-slate-700 hover:bg-slate-50"
        )}
        onClick={() => onChange("flashcards")}
      >
        <span className="inline-flex items-center gap-2">
          <LuLayers className={active === "flashcards" ? "text-white" : "text-slate-400"} />
          Flashcards
        </span>
        <span className={clsx("rounded-full px-2 py-0.5 text-sm",
          active === "flashcards" ? "bg-white/20" : "bg-slate-100 text-slate-700"
        )}>
          {counts.flashcards}
        </span>
      </button>

      <button
        className={clsx(base, "mt-3",
          active === "notes"
            ? "bg-sky-600 text-white"
            : "text-slate-700 hover:bg-slate-50"
        )}
        onClick={() => onChange("notes")}
      >
        <span className="inline-flex items-center gap-2">
          <LuFileText className={active === "notes" ? "text-white" : "text-slate-400"} />
          Notes
        </span>
        <span className={clsx("rounded-full px-2 py-0.5 text-sm",
          active === "notes" ? "bg-white/20" : "bg-slate-100 text-slate-700"
        )}>
          {counts.notes}
        </span>
      </button>
    </aside>
  );
}
