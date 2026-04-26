import { QUESTIONS } from "@/data/questions";
import {
  ALL_AXES,
  ORGAN_AXES,
  QI_BLOOD_FLUID_AXES,
  type Answer,
  type AxisId,
  type OrganAxisId,
  type QiBloodFluidAxisId,
} from "@/types/question";
import type { AxisScore, ScoringResult } from "@/types/scoring";

export const SCORING_VERSION = "1.0.0";

const SECONDARY_THRESHOLD = 60;
const SECONDARY_DIFF_FROM_PRIMARY = 15;
const ORGAN_WEAK_THRESHOLD = 60;
const MAX_WEAK_ORGANS = 2;

function emptyAxisScore(): AxisScore {
  const acc = {} as AxisScore;
  for (const a of ALL_AXES) acc[a] = 0;
  return acc;
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export function scoreAnswers(answers: Answer[]): ScoringResult {
  const raw = emptyAxisScore();
  const maxPossible = emptyAxisScore();

  const byId = new Map(QUESTIONS.map((q) => [q.id, q]));

  for (const a of answers) {
    const q = byId.get(a.questionId);
    if (!q) continue;
    const centered = a.value - 3; // -2..+2
    for (const w of q.weights) {
      raw[w.axis] += centered * w.weight;
      maxPossible[w.axis] += 2 * Math.abs(w.weight);
    }
  }

  const normalized = emptyAxisScore();
  for (const a of ALL_AXES) {
    const range = maxPossible[a] || 1;
    normalized[a] = clamp(50 + (raw[a] / range) * 50, 0, 100);
  }

  // Primary/secondary from 気血津液
  const qbfRanking = [...QI_BLOOD_FLUID_AXES]
    .map((a) => ({ axis: a as QiBloodFluidAxisId, score: normalized[a] }))
    .sort((x, y) => y.score - x.score);

  const primary: AxisId = qbfRanking[0].axis;
  const second = qbfRanking[1];
  const secondary: AxisId | null =
    second.score >= SECONDARY_THRESHOLD &&
    qbfRanking[0].score - second.score <= SECONDARY_DIFF_FROM_PRIMARY
      ? second.axis
      : null;

  // Weak organs
  const organRanking = [...ORGAN_AXES]
    .map((a) => ({ axis: a as OrganAxisId, score: normalized[a] }))
    .filter((o) => o.score >= ORGAN_WEAK_THRESHOLD)
    .sort((x, y) => y.score - x.score)
    .slice(0, MAX_WEAK_ORGANS);

  const weakOrgans: AxisId[] = organRanking.map((o) => o.axis);

  return {
    raw,
    maxPossible,
    normalized,
    primary,
    secondary,
    weakOrgans,
    computedAt: new Date().toISOString(),
    version: SCORING_VERSION,
  };
}
