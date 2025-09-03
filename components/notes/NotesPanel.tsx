"use client";

import SimpleNotepad from "./SimpleNotePad";


export default function NotesPanel({ storageKey }: { storageKey?: string }) {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <SimpleNotepad storageKey={storageKey ?? "mystudysphere-lesson-notes"} />
    </div>
  );
}
