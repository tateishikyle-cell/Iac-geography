import { AnswerField, GeographyQuestion } from '../data/questions';

export type FieldVerdict = 'empty' | 'correct' | 'typo' | 'incorrect';

export interface FieldGrade {
  fieldId: string;
  verdict: FieldVerdict;
  matchedExpected?: string;
}

export interface QuestionGrade {
  status: 'unanswered' | 'correct' | 'partial' | 'incorrect';
  fieldGrades: Record<string, FieldGrade>;
}

export function normalizeText(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’"`]/g, '')
    .replace(/[.,;:!?()\-–—/]/g, ' ')
    .replace(/\b(the|a|an)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const dp: number[] = Array.from({ length: b.length + 1 }, (_, j) => j);

  for (let i = 1; i <= a.length; i++) {
    let prev = i - 1;
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }
  return dp[b.length];
}

function matchSingleTarget(input: string, field: AnswerField): { matched: boolean; isTypo: boolean; target?: string } {
  const normInput = normalizeText(input);
  if (!normInput) {
    return { matched: false, isTypo: false };
  }

  for (const candidate of field.accepted) {
    if (normalizeText(candidate) === normInput) {
      return { matched: true, isTypo: false, target: candidate };
    }
  }

  if (field.keywordSets) {
    for (const kwSet of field.keywordSets) {
      if (kwSet.every((kw) => normInput.includes(normalizeText(kw)))) {
        return { matched: true, isTypo: false, target: field.accepted[0] };
      }
    }
  }

  for (const candidate of field.accepted) {
    const normCand = normalizeText(candidate);
    const maxDist = normCand.length >= 9 ? 2 : normCand.length >= 5 ? 1 : 0;
    if (maxDist > 0 && Math.abs(normInput.length - normCand.length) <= maxDist) {
      const dist = levenshtein(normInput, normCand);
      if (dist <= maxDist) {
        return { matched: true, isTypo: true, target: candidate };
      }
    }
  }

  return { matched: false, isTypo: false };
}

export function gradeQuestion(
  question: GeographyQuestion,
  userValues: Record<string, string>
): QuestionGrade {
  const fieldGrades: Record<string, FieldGrade> = {};

  const nonEmptyCount = question.fields.filter(
    (f) => (userValues[f.id] ?? '').trim().length > 0
  ).length;

  if (nonEmptyCount === 0) {
    for (const f of question.fields) {
      fieldGrades[f.id] = { fieldId: f.id, verdict: 'empty' };
    }
    return { status: 'unanswered', fieldGrades };
  }

  // Group unordered fields so e.g. ["Spain", "Portugal", "France"] can be entered in any order
  const unorderedGroups = new Map<string, AnswerField[]>();
  const orderedFields: AnswerField[] = [];

  for (const field of question.fields) {
    if (field.unorderedGroup) {
      const group = unorderedGroups.get(field.unorderedGroup) ?? [];
      group.push(field);
      unorderedGroups.set(field.unorderedGroup, group);
    } else {
      orderedFields.push(field);
    }
  }

  for (const field of orderedFields) {
    const raw = userValues[field.id] ?? '';
    if (!raw.trim()) {
      fieldGrades[field.id] = { fieldId: field.id, verdict: 'empty' };
      continue;
    }
    const res = matchSingleTarget(raw, field);
    if (res.matched) {
      fieldGrades[field.id] = {
        fieldId: field.id,
        verdict: res.isTypo ? 'typo' : 'correct',
        matchedExpected: res.target,
      };
    } else {
      fieldGrades[field.id] = { fieldId: field.id, verdict: 'incorrect' };
    }
  }

  for (const [, groupFields] of unorderedGroups.entries()) {
    const usedTargets = new Set<number>();

    // First pass: exact matches
    for (const field of groupFields) {
      const raw = userValues[field.id] ?? '';
      if (!raw.trim()) {
        fieldGrades[field.id] = { fieldId: field.id, verdict: 'empty' };
        continue;
      }

      let foundIndex = -1;
      let matchedTarget: string | undefined;
      for (let i = 0; i < groupFields.length; i++) {
        if (usedTargets.has(i)) continue;
        const candidateField = groupFields[i];
        const normInput = normalizeText(raw);
        if (candidateField.accepted.some((a) => normalizeText(a) === normInput)) {
          foundIndex = i;
          matchedTarget = candidateField.accepted[0];
          break;
        }
      }
      if (foundIndex !== -1) {
        usedTargets.add(foundIndex);
        fieldGrades[field.id] = {
          fieldId: field.id,
          verdict: 'correct',
          matchedExpected: matchedTarget,
        };
      }
    }

    // Second pass: typo / fuzzy matches for remaining fields
    for (const field of groupFields) {
      if (fieldGrades[field.id]) continue;
      const raw = userValues[field.id] ?? '';
      let foundIndex = -1;
      let matchedTarget: string | undefined;

      for (let i = 0; i < groupFields.length; i++) {
        if (usedTargets.has(i)) continue;
        const res = matchSingleTarget(raw, groupFields[i]);
        if (res.matched) {
          foundIndex = i;
          matchedTarget = res.target;
          break;
        }
      }

      if (foundIndex !== -1) {
        usedTargets.add(foundIndex);
        fieldGrades[field.id] = {
          fieldId: field.id,
          verdict: 'typo',
          matchedExpected: matchedTarget,
        };
      } else {
        fieldGrades[field.id] = { fieldId: field.id, verdict: 'incorrect' };
      }
    }
  }

  const grades = Object.values(fieldGrades);
  const allCorrect = grades.every((g) => g.verdict === 'correct' || g.verdict === 'typo');
  const anyCorrect = grades.some((g) => g.verdict === 'correct' || g.verdict === 'typo');

  return {
    status: allCorrect ? 'correct' : anyCorrect ? 'partial' : 'incorrect',
    fieldGrades,
  };
}

export function buildHintMask(answer: string): string {
  return answer
    .split(' ')
    .map((word) => {
      if (word.length <= 2) return word;
      return `${word[0]}${'_'.repeat(Math.min(word.length - 1, 7))}`;
    })
    .join(' ');
}
