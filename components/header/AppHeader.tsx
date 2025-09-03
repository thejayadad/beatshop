import { FiUser } from "react-icons/fi";
import { LuGraduationCap,  } from "react-icons/lu";

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-white py-4 backdrop-blur">
      <div className="mx-auto flex max-w-screen-xl items-center justify-between px-4 md:px-6">
        {/* Left logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400">
            <LuGraduationCap className="text-white" size={22} />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-neutral-700 leading-tight">
            MyStudySphere
          </span>
        </div>

        {/* Right user avatar */}
        <div className="flex items-center gap-3">
          <button
            aria-label="User menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-sky-600 hover:bg-sky-200 transition"
          >
            <FiUser size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
