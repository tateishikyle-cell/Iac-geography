import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  RotateCcw,
  Search,
} from 'lucide-react';
import { GeographyQuestion } from '../data/questions';
import { QuestionGrade } from '../utils/grader';
import { QuestionUserState } from './FocusInputStage';

interface WorksheetViewProps {
  questions: GeographyQuestion[];
  userStateMap: Record<number, QuestionUserState>;
  gradeMap: Record<number, QuestionGrade>;
  onChangeField: (questionId: number, fieldId: string, value: string) => void;
  onCheckQuestion: (questionId: number) => void;
  onRevealQuestion: (questionId: number) => void;
  onClearQuestion: (questionId: number) => void;
  onCheckAllFilled: (questionIds: number[]) => void;
  onOpenInFocus: (questionId: number) => void;
}

export function WorksheetView({
  questions,
  userStateMap,
  gradeMap,
  onChangeField,
  onCheckQuestion,
  onRevealQuestion,
  onClearQuestion,
  onCheckAllFilled,
  onOpenInFocus,
}: WorksheetViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'unanswered' | 'correct' | 'review'
  >('all');
  const inputMapRef = useRef<Map<string, HTMLInputElement>>(new Map());

  const filteredQuestions = questions.filter((q) => {
    const query = searchQuery.trim().toLowerCase();
    if (query) {
      const matchesPrompt = q.prompt.toLowerCase().includes(query);
      const matchesCat = q.category.toLowerCase().includes(query);
      const matchesNum = String(q.id) === query;
      if (!matchesPrompt && !matchesCat && !matchesNum) return false;
    }

    const st = userStateMap[q.id];
    const gr = gradeMap[q.id];
    if (statusFilter === 'unanswered') {
      return !st?.checked && !st?.revealed;
    }
    if (statusFilter === 'correct') {
      return Boolean(st?.checked && gr?.status === 'correct' && !st.revealed);
    }
    if (statusFilter === 'review') {
      return Boolean(
        st?.revealed ||
          (st?.checked && (gr?.status === 'incorrect' || gr?.status === 'partial'))
      );
    }
    return true;
  });

  const focusField = (questionId: number, fieldId: string) => {
    const key = `${questionId}:${fieldId}`;
    inputMapRef.current.get(key)?.focus();
  };

  const handleFieldKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    qIndex: number,
    fIndex: number
  ) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const currentQ = filteredQuestions[qIndex];
      if (!currentQ) return;

      if (fIndex < currentQ.fields.length - 1) {
        focusField(currentQ.id, currentQ.fields[fIndex + 1].id);
      } else {
        onCheckQuestion(currentQ.id);
        const nextQ = filteredQuestions[qIndex + 1];
        if (nextQ) {
          focusField(nextQ.id, nextQ.fields[0].id);
        }
      }
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-12">
      {/* Worksheet Controls Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 mb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search question number or keyword..."
              aria-label="Search worksheet questions"
              className="w-full min-h-[40px] pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-sky-700 focus:ring-2 focus:ring-sky-700/20"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'unanswered', label: 'Unanswered' },
                { id: 'correct', label: 'Verified' },
                { id: 'review', label: 'Review' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  statusFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-mono tabular-nums text-slate-500">
            {filteredQuestions.length} items
          </span>
          <button
            type="button"
            onClick={() => onCheckAllFilled(filteredQuestions.map((q) => q.id))}
            className="px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
          >
            Check All Entered
          </button>
        </div>
      </div>

      {/* Answer Sheet Table / Rows */}
      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        {filteredQuestions.length === 0 ? (
          <div className="py-12 px-6 text-center text-sm text-slate-500">
            No questions match your current search or filter.
          </div>
        ) : (
          filteredQuestions.map((q, qIndex) => {
            const st = userStateMap[q.id] ?? {
              values: {},
              checked: false,
              revealed: false,
            };
            const gr = gradeMap[q.id];
            const isEvaluated = st.checked || st.revealed;
            const anyEntered = q.fields.some(
              (f) => (st.values[f.id] ?? '').trim().length > 0
            );

            return (
              <div
                key={q.id}
                className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(340px,460px)] gap-4 lg:gap-6 items-start"
              >
                {/* Left Column: Question Number, Category, Prompt */}
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <button
                      type="button"
                      onClick={() => onOpenInFocus(q.id)}
                      className="font-mono tabular-nums font-medium text-sky-700 hover:text-sky-900 hover:underline cursor-pointer"
                    >
                      #{String(q.id).padStart(3, '0')}
                    </button>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span>{q.category}</span>
                    {isEvaluated && (
                      <>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        {gr?.status === 'correct' && !st.revealed ? (
                          <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            Verified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-medium text-amber-700">
                            <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                            {st.revealed ? 'Revealed' : 'Review'}
                          </span>
                        )}
                      </>
                    )}
                  </div>

                  <p className="text-sm sm:text-[15px] font-medium text-slate-900 leading-relaxed">
                    {q.prompt}
                  </p>

                  {isEvaluated && (
                    <p className="text-xs text-slate-600 pt-0.5">
                      <span className="text-slate-400">Guide Answer: </span>
                      <span className="font-medium text-slate-800">{q.answerKey}</span>
                    </p>
                  )}
                </div>

                {/* Right Column: Inline Labeled Input Fields + Compact Row Actions */}
                <div className="space-y-2.5">
                  <div
                    className={`grid gap-2 ${
                      q.fields.length === 2
                        ? 'sm:grid-cols-2'
                        : q.fields.length >= 3
                        ? 'sm:grid-cols-3'
                        : 'grid-cols-1'
                    }`}
                  >
                    {q.fields.map((field, fIndex) => {
                      const val = st.values[field.id] ?? '';
                      const fGrade = gr?.fieldGrades[field.id];
                      const showFieldStatus = isEvaluated && !st.revealed;

                      let inputStyle =
                        'border-slate-300 focus:border-sky-700 focus:ring-sky-700/20';
                      if (showFieldStatus && fGrade) {
                        if (fGrade.verdict === 'correct' || fGrade.verdict === 'typo') {
                          inputStyle =
                            'border-emerald-500 bg-emerald-50/40 focus:border-emerald-600 focus:ring-emerald-600/20';
                        } else {
                          inputStyle =
                            'border-amber-500 bg-amber-50/40 focus:border-amber-600 focus:ring-amber-600/20';
                        }
                      }

                      return (
                        <div key={field.id} className="flex flex-col gap-1">
                          {q.fields.length > 1 && (
                            <label
                              htmlFor={`sheet-${q.id}-${field.id}`}
                              className="text-[11px] font-medium text-slate-500 truncate"
                            >
                              {field.label}
                            </label>
                          )}
                          <input
                            ref={(el) => {
                              const key = `${q.id}:${field.id}`;
                              if (el) {
                                inputMapRef.current.set(key, el);
                              } else {
                                inputMapRef.current.delete(key);
                              }
                            }}
                            id={`sheet-${q.id}-${field.id}`}
                            aria-label={`Question ${q.id} — ${field.label}`}
                            type="text"
                            autoComplete="off"
                            spellCheck={false}
                            value={val}
                            onChange={(e) =>
                              onChangeField(q.id, field.id, e.target.value)
                            }
                            onKeyDown={(e) => handleFieldKeyDown(e, qIndex, fIndex)}
                            placeholder={field.label}
                            className={`w-full min-h-[40px] px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-400 bg-white border rounded-lg transition-colors focus:outline-none focus:ring-2 ${inputStyle}`}
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    {anyEntered && (
                      <button
                        type="button"
                        onClick={() => onCheckQuestion(q.id)}
                        className="px-3 py-1.5 text-xs font-medium text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Check
                      </button>
                    )}
                    {!st.revealed && (
                      <button
                        type="button"
                        onClick={() => onRevealQuestion(q.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Show</span>
                      </button>
                    )}
                    {(anyEntered || isEvaluated) && (
                      <button
                        type="button"
                        onClick={() => onClearQuestion(q.id)}
                        aria-label={`Clear question ${q.id}`}
                        className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Clear</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
