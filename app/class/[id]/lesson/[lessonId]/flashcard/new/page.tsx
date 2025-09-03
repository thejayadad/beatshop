import { LuArrowLeft } from "react-icons/lu";
import Link from "next/link";
import FlashcardForm from "@/components/flashcard/FlashCardForm";
import { createFlashcard } from "@/lib/actions/flashcard/FlashCard";

export default function NewFlashcardPage({
  params,
}: { params: { classId: string; lessonId: string } }) {
  // Bind server action to include ids (so the form only submits FormData)
  const action = createFlashcard.bind(null, params.classId, params.lessonId);

  return (
    <main className="min-h-screen bg-sky-600">
      <section className="mx-auto max-w-7xl px-4 pt-5 md:px-6">
        <div className="mb-4 flex items-center gap-2">
          <Link
            href={`/class/${params.classId}/lesson/${params.lessonId}`}
            aria-label="Back to lesson"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/60 text-slate-600 hover:bg-white/80"
          >
            <LuArrowLeft size={18} />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-white">New Flashcard</h1>
        </div>

        <FlashcardForm
          action={action as any}
          initial={{ type: "text" }}
          submitLabel="Create Flashcard"
        />
      </section>
    </main>
  );
}
