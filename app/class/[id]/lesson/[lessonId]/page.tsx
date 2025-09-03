import LessonContent from "@/components/lesson/LessonContent";
import LessonHeader from "@/components/lesson/LessonHeader";

// mock fetch (design only)
async function getLesson(_: string) {
  return {
    id: "l1",
    title: "First Lesson",
    flashcards: [
      { id: "f1", front: "Favorite Football Team", back: "Your answer here" },
      { id: "f2", front: "Capital of France?", back: "Paris" },
    ],
    notesCount: 1,
  };
}

export default async function LessonPage({
  params,
}: { params: { classId: string; lessonId: string } }) {
  const data = await getLesson(params.lessonId);

  return (
    <main className="min-h-screen bg-sky-600">
      {/* pass ids so header buttons can link correctly */}
      <LessonHeader
        title={data.title}
        classId={params.classId}
        lessonId={params.lessonId}
      />

      <section className="mx-auto max-w-7xl gap-6 px-4 pb-14 pt-4 md:grid md:grid-cols-[280px_1fr] md:px-6">
        <LessonContent
          counts={{ flashcards: data.flashcards.length, notes: data.notesCount }}
          cards={data.flashcards}
        />
      </section>
    </main>
  );
}
