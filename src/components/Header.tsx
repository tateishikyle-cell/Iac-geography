export type ViewMode = 'focus' | 'worksheet' | 'key';

interface HeaderProps {
  viewMode: ViewMode;
  onChangeView: (mode: ViewMode) => void;
  onJumpNextOpen: () => void;
  hasUnanswered: boolean;
}

export function Header({
  viewMode,
  onChangeView,
  onJumpNextOpen,
  hasUnanswered,
}: HeaderProps) {
  const navItems: { id: ViewMode; label: string }[] = [
    { id: 'focus', label: 'Focus Input' },
    { id: 'worksheet', label: 'Answer Sheet' },
    { id: 'key', label: 'Answer Key' },
  ];

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onChangeView('focus')}
          className="font-display text-xl font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 rounded-md px-1 -ml-1"
        >
          Atlas 100
        </button>

        <nav
          aria-label="Primary workspace views"
          className="flex items-center gap-6 sm:gap-8 overflow-x-auto"
        >
          {navItems.map((item) => {
            const active = viewMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeView(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 rounded-md px-1 ${
                  active
                    ? 'text-slate-900'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-1 bottom-0 h-0.5 bg-sky-700 rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="shrink-0 hidden sm:block">
          <button
            type="button"
            onClick={onJumpNextOpen}
            className="px-4 py-2 text-sm font-medium text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2"
          >
            {hasUnanswered ? 'Next Unanswered' : 'Review Missed'}
          </button>
        </div>
      </div>
    </header>
  );
}
