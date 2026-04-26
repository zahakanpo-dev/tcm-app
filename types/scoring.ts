import type { AxisId } from "./question";

export type AxisScore = Record<AxisId, number>;

export interface ScoringResult {
  raw: AxisScore;
  maxPossible: AxisScore;
  normalized: AxisScore;
  primary: AxisId;
  secondary: AxisId | null;
  weakOrgans: AxisId[];
  computedAt: string;
  version: string;
}
