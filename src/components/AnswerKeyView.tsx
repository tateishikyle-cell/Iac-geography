import { useState } from 'react';
import { ArrowUpRight, Eye, EyeOff, Search } from 'lucide-react';
import { GeographyQuestion } from '../data/questions';

interface AnswerKeyViewProps {
  questions: GeographyQuestion[];
  onOpenInFocus: (questionId: number) => void;
}

export function AnswerKeyView({ questions, onOpenInFocus }: AnswerKeyViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [hideAnswers, setHideAnswers] = useState(false);

  const filtered = questions.filter((q) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      q.prompt.toLowerCase().includes(query) ||
      q.answerKey.toLowerCase().includes(query) ||
      q.category.toLowerCase().includes(query) ||
      String(q.id) === query
    );
  });

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-12">
      <div className="bg-white border border-slate-200 rounded-xl p-4 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions or answers..."
            aria-label="Search answer key"
            className="w-full min-h-[40px] pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-sky-700 focus:ring-2 focus:ring-sky-700/20"
          />
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-mono tabular-nums text-slate-500">
            {filtered.length} entries
          </span>
          <button
            type="button"
            onClick={() => setHideAnswers((h) => !h)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
          >
            {hideAnswers ? (
              <>
                <Eye className="w-4 h-4 text-slate-500" aria-hidden="true" />
                <span>Show Answers</span>
              </>
            ) : (
              <>
                <EyeOff className="w-4 h-4 text-slate-500" aria-hidden="true" />
                <span>Hide Answers</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        {filtered.length === 0 ? (
          <div className="py-12 px-6 text-center text-sm text-slate-500">
            No matching questions or answers found.
          </div>
        ) : (
          filtered.map((q) => (
            <div
              key={q.id}
              className="p-4 sm:px-6 sm:py-4 grid grid-cols-1 md:grid-cols-[72px_minmax(0,1fr)_minmax(220px,340px)_auto] gap-2 md:gap-4 items-baseline"
            >
              <span className="font-mono tabular-nums text-xs font-medium text-slate-500">
                #{String(q.id).padStart(3, '0')}
              </span>
              <div>
                <p className="text-sm font-medium text-slate-900">{q.prompt}</p>
                <p className="text-xs text-slate-500 mt-0.5">{q.category}</p>
              </div>
              <div className="text-sm font-semibold text-slate-900">
                {hideAnswers ? (
                  <span className="text-slate-400 font-normal italic">
                    Hidden for self-test
                  </span>
                ) : (
                  q.answerKey
                )}
              </div>
              <div className="md:text-right">
                <button
                  type="button"
                  onClick={() => onOpenInFocus(q.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 hover:text-sky-900 hover:underline whitespace-nowrap cursor-pointer"
                >
                  <span>Practice</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
