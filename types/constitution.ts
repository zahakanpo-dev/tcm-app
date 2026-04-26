import type { AxisId } from "./question";

export interface ConstitutionMaster {
  id: AxisId;
  nameJa: string;
  shortDescription: string;
  longDescription: string;
  symptoms: string[];
  causes: string[];
  recommendedFoodIds: string[];
  avoidFoodIds: string[];
  acupointIds: string[];
  herbIds: string[];
  category: "organ" | "qi_blood_fluid";
  illustration?: string;
}

export interface Food {
  id: string;
  nameJa: string;
  nature: "cold" | "cool" | "neutral" | "warm" | "hot";
  flavors: ("sour" | "bitter" | "sweet" | "pungent" | "salty")[];
  effects: string[];
  notesJa: string;
}

export interface Acupoint {
  id: string;
  nameJa: string;
  meridian: string;
  location: string;
  effects: string[];
}

export interface Herb {
  id: string;
  nameJa: string;
  applicableAxes: AxisId[];
  summary: string;
}
