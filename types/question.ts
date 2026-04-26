export const ORGAN_AXES = ["liver", "heart", "spleen", "lung", "kidney"] as const;

export const QI_BLOOD_FLUID_AXES = [
  "qi_deficiency",
  "qi_stagnation",
  "blood_deficiency",
  "blood_stasis",
  "yin_deficiency",
  "yang_deficiency",
  "phlegm_dampness",
  "damp_heat",
] as const;

export const ALL_AXES = [...ORGAN_AXES, ...QI_BLOOD_FLUID_AXES] as const;

export type OrganAxisId = (typeof ORGAN_AXES)[number];
export type QiBloodFluidAxisId = (typeof QI_BLOOD_FLUID_AXES)[number];
export type AxisId = (typeof ALL_AXES)[number];

export type LikertValue = 1 | 2 | 3 | 4 | 5;

export const LIKERT_LABELS: Record<LikertValue, string> = {
  1: "全く当てはまらない",
  2: "あまり当てはまらない",
  3: "どちらでもない",
  4: "やや当てはまる",
  5: "とてもよく当てはまる",
};

export type QuestionCategory = "physical" | "mental" | "lifestyle" | "appearance";

export interface AxisWeight {
  axis: AxisId;
  weight: number;
}

export interface Question {
  id: string;
  text: string;
  category: QuestionCategory;
  weights: AxisWeight[];
}

export interface Answer {
  questionId: string;
  value: LikertValue;
}
