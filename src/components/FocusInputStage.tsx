import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  HelpCircle,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { GeographyQuestion } from '../data/questions';
import { buildHintMask, QuestionGrade } from '../utils/grader';

export interface QuestionUserState {
  values: Record<string, string>;
  checked: boolean;
  revealed: boolean;
}

interface FocusInputStageProps {
  questions: GeographyQuestion[];
  allQuestions: GeographyQuestion[];
  activeQuestionId: number;
  onSelectQuestion: (id: number) => void;
  userStateMap: Record<number, QuestionUserState>;
  gradeMap: Record<number, QuestionGrade>;
  onChangeField: (questionId: number, fieldId: string, value: string) => void;
  onCheckQuestion: (questionId: number) => void;
  onRevealQuestion: (questionId: number) => void;
  onClearQuestion: (questionId: number) => void;
  onShuffleNext: () => void;
}

export function FocusInputStage({
  questions,
  allQuestions,
  activeQuestionId,
  onSelectQuestion,
  userStateMap,
  gradeMap,
  onChangeField,
  onCheckQuestion,
  onRevealQuestion,
  onClearQuestion,
  onShuffleNext,
}: FocusInputStageProps) {
  const [showHint, setShowHint] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const activeQuestion =
    questions.find((q) => q.id === activeQuestionId) ??
    questions[0] ??
    allQuestions[0];

  const activeIndexInFiltered = questions.findIndex(
    (q) => q.id === activeQuestion?.id
  );

  const userState: QuestionUserState = userStateMap[activeQuestion.id] ?? {
    values: {},
    checked: false,
    revealed: false,
  };
  const grade = gradeMap[activeQuestion.id];

  useEffect(() => {
    setShowHint(false);
    inputRefs.current = inputRefs.current.slice(0, activeQuestion.fields.length);
    const timer = window.setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 30);
    return () => window.clearTimeout(timer);
  }, [activeQuestion.id, activeQuestion.fields.length]);

  const handleGoPrev = () => {
    if (questions.length === 0) return;
    const prevIdx =
      activeIndexInFiltered > 0 ? activeIndexInFiltered - 1 : questions.length - 1;
    onSelectQuestion(questions[prevIdx].id);
  };

  const handleGoNext = () => {
    if (questions.length === 0) return;
    const nextIdx =
      activeIndexInFiltered >= 0 && activeIndexInFiltered < questions.length - 1
        ? activeIndexInFiltered + 1
        : 0;
    onSelectQuestion(questions[nextIdx].id);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    fieldIndex: number
  ) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (fieldIndex < activeQuestion.fields.length - 1) {
        inputRefs.current[fieldIndex + 1]?.focus();
      } else if (!userState.checked && !userState.revealed) {
        onCheckQuestion(activeQuestion.id);
      } else {
        handleGoNext();
      }
    }
  };

  const anyValueEntered = activeQuestion.fields.some(
    (f) => (userState.values[f.id] ?? '').trim().length > 0
  );

  const isEvaluated = userState.checked || userState.revealed;
  const statusLabel = userState.revealed
    ? 'Answer Revealed'
    : grade?.status === 'correct'
    ? 'Verified Correct'
    : grade?.status === 'partial'
    ? 'Partially Correct'
    : 'Needs Review';

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-12">
      {/* Main Interactive Question Stage */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span className="font-mono tabular-nums text-slate-700">
              Question {String(activeQuestion.id).padStart(3, '0')} of 100
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>{activeQuestion.category}</span>
          </div>

          <button
            type="button"
            onClick={onShuffleNext}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 py-1.5 px-2.5 rounded-md hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
          >
            <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Random Question</span>
          </button>
        </div>

        <h2 className="font-display text-2xl sm:text-[28px] font-semibold leading-snug text-slate-900 text-balance mb-7">
          {activeQuestion.prompt}
        </h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!isEvaluated) {
              onCheckQuestion(activeQuestion.id);
            } else {
              handleGoNext();
            }
          }}
          className="space-y-4"
        >
          <div
            className={`grid gap-4 ${
              activeQuestion.fields.length === 2
                ? 'sm:grid-cols-2'
                : activeQuestion.fields.length >= 3
                ? 'sm:grid-cols-3'
                : 'grid-cols-1'
            }`}
          >
            {activeQuestion.fields.map((field, idx) => {
              const value = userState.values[field.id] ?? '';
              const fieldGrade = grade?.fieldGrades[field.id];
              const showFieldState = isEvaluated && !userState.revealed;

              let borderClass =
                'border-slate-300 focus:border-sky-700 focus:ring-sky-700/20';
              if (showFieldState && fieldGrade) {
                if (fieldGrade.verdict === 'correct' || fieldGrade.verdict === 'typo') {
                  borderClass =
                    'border-emerald-500 bg-emerald-50/40 focus:border-emerald-600 focus:ring-emerald-600/20';
                } else {
                  borderClass =
                    'border-amber-500 bg-amber-50/40 focus:border-amber-600 focus:ring-amber-600/20';
                }
              }

              return (
                <div key={field.id} className="flex flex-col gap-1.5">
                  <label
                    htmlFor={`focus-field-${activeQuestion.id}-${field.id}`}
                    className="text-xs font-semibold text-slate-700 flex items-center justify-between gap-2"
                  >
                    <span>{field.label}</span>
                    {field.unorderedGroup && (
                      <span className="font-normal text-slate-400">Any order</span>
                    )}
                  </label>
                  <input
                    ref={(el) => {
                      inputRefs.current[idx] = el;
                    }}
                    id={`focus-field-${activeQuestion.id}-${field.id}`}
                    type="text"
                    autoComplete="off"
                    spellCheck={false}
                    value={value}
                    onChange={(e) =>
                      onChangeField(activeQuestion.id, field.id, e.target.value)
                    }
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    placeholder="Type your answer..."
                    className={`w-full min-h-[46px] px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 bg-white border rounded-lg transition-colors focus:outline-none focus:ring-2 ${borderClass}`}
                  />

                  {showHint && (
                    <p className="text-xs font-mono text-sky-800 bg-sky-50 border border-sky-200 rounded-md px-2.5 py-1.5">
                      Hint: {buildHintMask(field.accepted[0])}
                    </p>
                  )}

                  {showFieldState && fieldGrade && (
                    <div className="flex items-center gap-1.5 text-xs font-medium mt-0.5">
                      {fieldGrade.verdict === 'correct' ? (
                        <>
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="text-emerald-700">Correct</span>
                        </>
                      ) : fieldGrade.verdict === 'typo' ? (
                        <>
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="text-emerald-700">
                            Accepted ({fieldGrade.matchedExpected})
                          </span>
                        </>
                      ) : (
                        <>
                          <AlertCircle
                            className="w-3.5 h-3.5 text-amber-600 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="text-amber-700">
                            {fieldGrade.verdict === 'empty'
                              ? `Missing — ${field.accepted[0]}`
                              : `Expected: ${field.accepted[0]}`}
                          </span>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Primary & Utility Controls */}
          <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-2">
              {!isEvaluated ? (
                <button
                  type="submit"
                  className="px-5 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2"
                >
                  Check Answer
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleGoNext}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2"
                >
                  <span>Next Question</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
              >
                <HelpCircle className="w-4 h-4 text-slate-500" aria-hidden="true" />
                <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
              </button>

              {!userState.revealed && (
                <button
                  type="button"
                  onClick={() => onRevealQuestion(activeQuestion.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                >
                  <Eye className="w-4 h-4 text-slate-500" aria-hidden="true" />
                  <span>Reveal</span>
                </button>
              )}

              {(anyValueEntered || isEvaluated) && (
                <button
                  type="button"
                  onClick={() => onClearQuestion(activeQuestion.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[42px] text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleGoPrev}
                aria-label="Previous question"
                className="inline-flex items-center gap-1 px-3 py-2 min-h-[40px] text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={handleGoNext}
                aria-label="Next question"
                className="inline-flex items-center gap-1 px-3 py-2 min-h-[40px] text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </form>

        {/* Official Guide Answer Feedback Surface */}
        {isEvaluated && (
          <div
            role="status"
            aria-live="polite"
            className={`mt-6 p-4 rounded-lg border ${
              grade?.status === 'correct' && !userState.revealed
                ? 'bg-emerald-50/60 border-emerald-200'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              {grade?.status === 'correct' && !userState.revealed ? (
                <CheckCircle2
                  className="w-4 h-4 text-emerald-700 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <AlertCircle
                  className="w-4 h-4 text-amber-700 shrink-0"
                  aria-hidden="true"
                />
              )}
              <span
                className={`text-xs font-semibold ${
                  grade?.status === 'correct' && !userState.revealed
                    ? 'text-emerald-800'
                    : 'text-slate-800'
                }`}
              >
                {statusLabel}
              </span>
            </div>
            <p className="text-sm text-slate-700">
              <span className="text-slate-500">Guide Answer: </span>
              <strong className="font-semibold text-slate-900">
                {activeQuestion.answerKey}
              </strong>
            </p>
          </div>
        )}

        <p className="mt-5 text-xs text-slate-500">
          Tip: Press <kbd className="font-mono px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded text-slate-700">Enter</kbd> to advance between fields, check your answer, and move to the next question.
        </p>
      </div>
    </div>
  );
}
