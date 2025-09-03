import Link from "next/link";
import { LuArrowLeft, LuPlay } from "react-icons/lu";
import { NewFlashcardButton } from "../flashcard/NewFlashCardLink";

export default function LessonHeader({
  title,
  classId,
  lessonId,
}: {
  title: string;
  classId: string;
  lessonId: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-4 md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* back + title */}
        <div className="flex items-center gap-2">
          <Link
            href={`/class/${classId}`}
            aria-label="Back to class"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/60 text-slate-600 hover:bg-white/80"
          >
            <LuArrowLeft size={18} />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            {title}
          </h1>
        </div>

        {/* actions: white pills with colored icons */}
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-slate-700 shadow hover:bg-slate-50">
            <LuPlay className="text-green-600" size={18} />
            <span className="hidden md:inline">Play Lesson</span>
          </button>
          <NewFlashcardButton classId={classId} lessonId={lessonId} />
        </div>
      </div>
    </section>
  );
}
