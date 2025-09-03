import Link from "next/link";
import { LuPlus } from "react-icons/lu";

export function NewFlashcardButton({ classId, lessonId }:{
  classId: string; lessonId: string;
}) {
  return (
    <Link
      href={`/class/${classId}/lesson/${lessonId}/flashcards/new`}
      className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-slate-700 shadow hover:bg-slate-50"
    >
      <LuPlus className="text-yellow-500" size={18} />
      <span className="hidden md:inline">New Flashcard</span>
    </Link>
  );
}
