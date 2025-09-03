import Link from "next/link";
import { ClassItem } from "@/lib/types";
import { LuFileText, LuLayers,  LuShare2, LuStar } from "react-icons/lu";
import { FiMoreVertical } from "react-icons/fi";

function Stars({ value = 3 }: { value?: number }) {
  return (
    <div className="flex items-center gap-1 text-amber-400">
      {Array.from({ length: 5 }, (_, i) => (
        <LuStar
          key={i}
          size={18}
          className={i < value ? "fill-amber-400 text-amber-400" : "text-amber-400"}
        />
      ))}
    </div>
  );
}

export default function ClassCard({ item }: { item: ClassItem }) {
  return (
    <li
      className="
        grid items-center
        [grid-template-columns:72px_1fr_auto]
        rounded-2xl bg-white shadow ring-1 ring-slate-200
      "
    >
      {/* Left yellow tile */}
      <div className="flex h-full items-center justify-center rounded-l-2xl bg-yellow-400">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 ring-2 ring-white/70">
          <LuShare2 className="text-white" size={20} />
        </div>
      </div>

      {/* Middle content */}
      <div className="min-w-0 px-4 py-3">
        <Link
          href={`/class/${item.id}`}
          className="truncate text-base font-semibold text-slate-900 hover:underline"
        >
          {item.title}
        </Link>

        <div className="mt-1 flex items-center text-slate-500">
          <span className="truncate">{item.owner}</span>
          <span className="mx-2 text-slate-300">•</span>

          <span className="inline-flex items-center gap-1">
            <LuLayers className="text-slate-400" size={18} />
            <span className="text-sm">{item.stacks}</span>
          </span>

          <span className="mx-2 text-slate-300">•</span>

          <span className="inline-flex items-center gap-1">
            <LuFileText className="text-slate-400" size={18} />
            <span className="text-sm">{item.docs}</span>
          </span>
        </div>
      </div>

      {/* Right stars + kebab */}
      <div className="flex items-center gap-4 pr-4">
        <Stars value={item.rating} />
        <button
          aria-label="More options"
          className="rounded-lg p-2 text-slate-900 hover:bg-slate-100"
        >
          <FiMoreVertical size={20} />
        </button>
      </div>
    </li>
  );
}
