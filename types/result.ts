import type { Answer } from "./question";
import type { ScoringResult } from "./scoring";

export interface Recipe {
  name: string;
  ingredients: string[];
  steps: string[];
  reason: string;
}

export interface DynamicPersonalization {
  recipes: {
    breakfast: Recipe;
    lunch: Recipe;
    dinner: Recipe;
  };
  lifestyleMessage: string;
  source: "ai" | "fallback";
  generatedAt: string;
  model: string;
}

export interface DiagnosisRecord {
  id: string;
  scoring: ScoringResult;
  answers: Answer[];
  personalization?: DynamicPersonalization;
  schemaVersion: number;
  createdAt: string;
}

export type SeasonId = "spring" | "summer" | "long_summer" | "autumn" | "winter";

export interface SeasonInfo {
  id: SeasonId;
  nameJa: string;
  monthsHint: string;
  description: string;
  illustration?: string;
}
