/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AnswerKeyView } from './components/AnswerKeyView';
import { CategoryFilter, CategoryFilterBar } from './components/CategoryFilterBar';
import { FocusInputStage, QuestionUserState } from './components/FocusInputStage';
import { Header, ViewMode } from './components/Header';
import { WorksheetView } from './components/WorksheetView';
import { CATEGORIES, QUESTIONS } from './data/questions';
import { gradeQuestion, QuestionGrade } from './utils/grader';

const STORAGE_KEY = 'atlas100_study_state_v1';

function loadSavedState(): Record<number, QuestionUserState> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<number, QuestionUserState>;
    }
    return {};
  } catch {
    return {};
  }
}

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('focus');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [activeQuestionId, setActiveQuestionId] = useState<number>(1);
  const [userStateMap, setUserStateMap] = useState<Record<number, QuestionUserState>>(
    () => loadSavedState()
  );
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(userStateMap));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [userStateMap]);

  const gradeMap = useMemo(() => {
    const map: Record<number, QuestionGrade> = {};
    for (const q of QUESTIONS) {
      const st = userStateMap[q.id];
      if (st) {
        map[q.id] = gradeQuestion(q, st.values);
      }
    }
    return map;
  }, [userStateMap]);

  const filteredQuestions = useMemo(() => {
    if (selectedCategory === 'All') return QUESTIONS;
    return QUESTIONS.filter((q) => q.category === selectedCategory);
  }, [selectedCategory]);

  // Keep activeQuestionId inside selectedCategory when category changes
  useEffect(() => {
    if (!filteredQuestions.some((q) => q.id === activeQuestionId)) {
      if (filteredQuestions.length > 0) {
        setActiveQuestionId(filteredQuestions[0].id);
      }
    }
  }, [filteredQuestions, activeQuestionId]);

  const statsByCategory = useMemo(() => {
    const compute = (list: typeof QUESTIONS) => {
      let correct = 0;
      let review = 0;
      let answered = 0;
      for (const q of list) {
        const st = userStateMap[q.id];
        const gr = gradeMap[q.id];
        if (st?.checked || st?.revealed) {
          answered++;
          if (st.checked && gr?.status === 'correct' && !st.revealed) {
            correct++;
          } else {
            review++;
          }
        }
      }
      return { total: list.length, correct, review, answered };
    };

    const result = {
      All: compute(QUESTIONS),
    } as Record<
      CategoryFilter,
      { total: number; correct: number; review: number; answered: number }
    >;

    for (const cat of CATEGORIES) {
      result[cat] = compute(QUESTIONS.filter((q) => q.category === cat));
    }

    return result;
  }, [userStateMap, gradeMap]);

  const handleChangeField = (questionId: number, fieldId: string, value: string) => {
    setUserStateMap((prev) => {
      const existing = prev[questionId] ?? {
        values: {},
        checked: false,
        revealed: false,
      };
      return {
        ...prev,
        [questionId]: {
          values: { ...existing.values, [fieldId]: value },
          checked: false,
          revealed: false,
        },
      };
    });
  };

  const handleCheckQuestion = (questionId: number) => {
    setUserStateMap((prev) => {
      const existing = prev[questionId] ?? {
        values: {},
        checked: false,
        revealed: false,
      };
      return {
        ...prev,
        [questionId]: {
          ...existing,
          checked: true,
          revealed: false,
        },
      };
    });
  };

  const handleRevealQuestion = (questionId: number) => {
    setUserStateMap((prev) => {
      const existing = prev[questionId] ?? {
        values: {},
        checked: false,
        revealed: false,
      };
      return {
        ...prev,
        [questionId]: {
          ...existing,
          checked: false,
          revealed: true,
        },
      };
    });
  };

  const handleClearQuestion = (questionId: number) => {
    setUserStateMap((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const handleCheckAllFilled = (questionIds: number[]) => {
    setUserStateMap((prev) => {
      const next = { ...prev };
      for (const id of questionIds) {
        const st = next[id];
        if (!st) continue;
        const hasInput = Object.values(st.values).some((v) => v.trim().length > 0);
        if (hasInput && !st.revealed) {
          next[id] = { ...st, checked: true };
        }
      }
      return next;
    });
  };

  const handleJumpNextOpen = () => {
    const pool = filteredQuestions.length > 0 ? filteredQuestions : QUESTIONS;
    const nextUnanswered =
      pool.find((q) => {
        const st = userStateMap[q.id];
        return !st?.checked && !st?.revealed;
      }) ??
      pool.find((q) => {
        const st = userStateMap[q.id];
        const gr = gradeMap[q.id];
        return st?.revealed || (st?.checked && gr?.status !== 'correct');
      }) ??
      pool[0];

    if (nextUnanswered) {
      setActiveQuestionId(nextUnanswered.id);
      setViewMode('focus');
    }
  };

  const handleShuffleNext = () => {
    const pool = filteredQuestions.length > 1 ? filteredQuestions : QUESTIONS;
    const candidates = pool.filter((q) => q.id !== activeQuestionId);
    const chosen =
      candidates[Math.floor(Math.random() * candidates.length)] ?? pool[0];
    if (chosen) {
      setActiveQuestionId(chosen.id);
    }
  };

  const handleOpenInFocus = (questionId: number) => {
    setActiveQuestionId(questionId);
    setViewMode('focus');
  };

  const handleResetAll = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      window.setTimeout(() => setConfirmReset(false), 4000);
      return;
    }
    setUserStateMap({});
    setConfirmReset(false);
    setActiveQuestionId(1);
  };

  const hasUnanswered = statsByCategory.All.answered < statsByCategory.All.total;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        viewMode={viewMode}
        onChangeView={setViewMode}
        onJumpNextOpen={handleJumpNextOpen}
        hasUnanswered={hasUnanswered}
      />

      <main className="flex-1">
        <CategoryFilterBar
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          statsByCategory={statsByCategory}
        />

        {viewMode === 'focus' && (
          <FocusInputStage
            questions={filteredQuestions}
            allQuestions={QUESTIONS}
            activeQuestionId={activeQuestionId}
            onSelectQuestion={setActiveQuestionId}
            userStateMap={userStateMap}
            gradeMap={gradeMap}
            onChangeField={handleChangeField}
            onCheckQuestion={handleCheckQuestion}
            onRevealQuestion={handleRevealQuestion}
            onClearQuestion={handleClearQuestion}
            onShuffleNext={handleShuffleNext}
          />
        )}

        {viewMode === 'worksheet' && (
          <WorksheetView
            questions={filteredQuestions}
            userStateMap={userStateMap}
            gradeMap={gradeMap}
            onChangeField={handleChangeField}
            onCheckQuestion={handleCheckQuestion}
            onRevealQuestion={handleRevealQuestion}
            onClearQuestion={handleClearQuestion}
            onCheckAllFilled={handleCheckAllFilled}
            onOpenInFocus={handleOpenInFocus}
          />
        )}

        {viewMode === 'key' && (
          <AnswerKeyView
            questions={filteredQuestions}
            onOpenInFocus={handleOpenInFocus}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            Atlas 100 · Progress saves automatically in your browser.
          </span>
          <button
            type="button"
            onClick={handleResetAll}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer ${
              confirmReset
                ? 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-100'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {confirmReset ? 'Click again to reset all 100 answers' : 'Reset All Progress'}
          </button>
        </div>
      </footer>
    </div>
  );
}
