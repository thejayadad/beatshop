import Link from "next/link";
import { FiMoreVertical } from "react-icons/fi";
import {
  LuArrowLeft,
  LuPlay,
  LuPlus,
  LuLayers,
  LuFileText,
  
} from "react-icons/lu";

// (Replace with Prisma)
async function getClass(id: string) {
  return {
    id,
    title: "First Class",
    lessons: [
      { id: "l1", title: "First Lesson", stacks: 2, docs: 1, played: true },
    ],
  };
}

function ActionButtons() {
  return (
    <div className="flex items-center gap-3">
      {/* Play */}
      <button
        className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-slate-700 shadow hover:bg-slate-50"
        aria-label="Play Class"
      >
        <LuPlay className="text-green-600" size={18} />
        <span className="hidden md:inline">Play Class</span>
      </button>

      {/* New Lesson */}
      <button
        className="inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-slate-700 shadow hover:bg-slate-50"
        aria-label="New Lesson"
      >
        <LuPlus className="text-yellow-500" size={18} />
        <span className="hidden md:inline">New Lesson</span>
      </button>
    </div>
  );
}

export default async function ClassPage({
  params,
}: {
  params: { id: string };
}) {
  const data = await getClass(params.id);

  return (
    <main className="min-h-screen bg-sky-600">
      {/* Page header (NOT the site header) */}
      <section className="mx-auto max-w-7xl px-4 py-5 md:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link
              href="/"
              aria-label="Back"
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-600 hover:bg-white/70 hover:text-slate-800 bg-white/60"
            >
              <LuArrowLeft size={18} />
            </Link>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              {data.title}
            </h1>
          </div>

          {/* Right actions (white pills with colored icons) */}
          <ActionButtons />
        </div>
      </section>

      {/* Lessons list */}
      <section className="mx-auto max-w-7xl px-4 md:px-6">
        <ul className="flex flex-col gap-4 pb-12">
          {data.lessons.map((l) => (
            <li
              key={l.id}
              className="group flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow ring-1 ring-slate-200/70"
            >
              {/* Left side: title + meta */}
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  <h3 className="truncate text-base font-semibold text-slate-900">
                    {l.title}
                  </h3>
                </div>

                <div className="mt-1 flex items-center gap-3 text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <LuLayers className="text-slate-400" size={18} />
                    <span className="text-sm">{l.stacks}</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <LuFileText className="text-slate-400" size={18} />
                    <span className="text-sm">{l.docs}</span>
                  </span>
                </div>
              </div>

              {/* Right side: status + kebab */}
              <div className="flex items-center gap-4">
                <span className="hidden md:inline text-sm font-medium text-green-600">
                  {l.played ? "Played" : ""}
                </span>
                <button
                  aria-label="More options"
                  className="rounded-lg p-2 text-slate-700 hover:bg-slate-100"
                >
                  <FiMoreVertical size={20} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
