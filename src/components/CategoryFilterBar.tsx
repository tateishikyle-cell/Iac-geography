import { CATEGORIES, Category } from '../data/questions';

export type CategoryFilter = 'All' | Category;

interface CategoryStats {
  total: number;
  correct: number;
  review: number;
  answered: number;
}

interface CategoryFilterBarProps {
  selectedCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  statsByCategory: Record<CategoryFilter, CategoryStats>;
}

export function CategoryFilterBar({
  selectedCategory,
  onSelectCategory,
  statsByCategory,
}: CategoryFilterBarProps) {
  const allStats = statsByCategory.All;
  const categories: CategoryFilter[] = ['All', ...CATEGORIES];

  return (
    <section
      aria-label="Progress summary and category filters"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-6 pb-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-4">
        <h1 className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-slate-900">
          World Geography Study Set
        </h1>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600 tabular-nums">
          <span>
            <strong className="font-semibold text-slate-900">{allStats.answered}</strong> of{' '}
            {allStats.total} answered
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>
            <strong className="font-semibold text-emerald-700">{allStats.correct}</strong> verified
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>
            <strong className="font-semibold text-amber-700">{allStats.review}</strong> need review
          </span>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Filter by geography category"
        className="flex items-center gap-1.5 overflow-x-auto pb-1"
      >
        {categories.map((cat) => {
          const stats = statsByCategory[cat];
          const active = selectedCategory === cat;
          const shortLabel =
            cat === 'All'
              ? 'All Questions'
              : cat === 'Landmarks, Natural Wonders & Parks'
              ? 'Landmarks & Parks'
              : cat === 'Countries, Territories & Regions'
              ? 'Countries & Regions'
              : cat === 'Lakes, Seas, Oceans & Canals'
              ? 'Lakes, Seas & Canals'
              : cat;

          return (
            <button
              key={cat}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 ${
                active
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <span>{shortLabel}</span>
              <span
                className={`ml-2 font-mono tabular-nums ${
                  active ? 'text-slate-300' : 'text-slate-400'
                }`}
              >
                {stats.correct}/{stats.total}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
