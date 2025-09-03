import TopActions from './TopActions';

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/15 bg-sky-600/95 py-3 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-yellow-400 shadow-inner" />
          <span className="text-xl font-extrabold tracking-tight text-white">
            classmaster.io
          </span>
        </div>
        <TopActions />
      </div>
    </header>
  );
}
