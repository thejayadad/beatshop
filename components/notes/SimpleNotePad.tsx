"use client";

import { useEffect, useRef, useState } from "react";

export default function SimpleNotepad({
  storageKey = "mystudysphere-notes",
  placeholder = "Write your notes here…",
}: {
  storageKey?: string;
  placeholder?: string;
}) {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");
  const timerRef = useRef<number | undefined>(undefined);

  // Load saved notes once
  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem(storageKey) : null;
    if (saved !== null) setText(saved);
  }, [storageKey]);

  // Debounced autosave
  useEffect(() => {
    if (typeof window === "undefined") return;
    window.clearTimeout(timerRef.current);
    setStatus("saving");
    timerRef.current = window.setTimeout(() => {
      localStorage.setItem(storageKey, text);
      setStatus("saved");
      setTimeout(() => setStatus("idle"), 800);
    }, 400);
    return () => window.clearTimeout(timerRef.current);
  }, [text, storageKey]);

  const clearNotes = () => {
    if (confirm("Clear notes? This cannot be undone.")) {
      setText("");
      localStorage.removeItem(storageKey);
    }
  };

  const copyNotes = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {/* noop */}
  };

  const downloadNotes = () => {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "notes.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-2xl bg-white shadow ring-1 ring-slate-200">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 p-3">
        <div className="text-sm text-slate-500 min-h-[1rem]">
          {status === "saving" ? "Saving…" : status === "saved" ? "Saved" : ""}
        </div>
        <div className="flex gap-2">
          <button onClick={copyNotes} className="rounded-md border border-slate-200 px-3 py-1.5 text-sm hover:bg-slate-50">
            Copy
          </button>
          <button onClick={downloadNotes} className="rounded-md border border-slate-200 px-3 py-1.5 text-sm hover:bg-slate-50">
            Download
          </button>
          <button onClick={clearNotes} className="rounded-md border border-rose-200 px-3 py-1.5 text-sm text-rose-600 hover:bg-rose-50">
            Clear
          </button>
        </div>
      </div>

      {/* Editor */}
      <div className="p-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
          className="h-80 w-full resize-y rounded-xl border border-slate-300 p-3 outline-none focus:ring-2 focus:ring-sky-300 md:h-96"
        />
      </div>
    </div>
  );
}
