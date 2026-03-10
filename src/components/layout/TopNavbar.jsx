function TopNavbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/70 bg-white/80 px-4 py-3 backdrop-blur sm:px-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Open sidebar"
            className="rounded-lg border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-50 lg:hidden"
            onClick={onMenuClick}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
              Welcome back
            </p>
            <h1 className="font-heading text-xl text-slate-900">
              Student Dashboard
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden min-w-52 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-500 sm:flex">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span className="text-sm">Search complaints</span>
          </div>

          <button
            type="button"
            className="relative rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-50"
            aria-label="Show notifications"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M15 17H5l1.4-1.4c.4-.4.6-.9.6-1.4V10a5 5 0 1 1 10 0v4.2c0 .5.2 1 .6 1.4L19 17h-4Z" />
              <path d="M9.5 18a2.5 2.5 0 0 0 5 0" />
            </svg>
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" />
          </button>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2 py-1.5">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-teal-100 text-sm font-semibold text-teal-700">
              AR
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-slate-800">Asha Rao</p>
              <p className="text-xs text-slate-500">CSE, 4th Year</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default TopNavbar;
