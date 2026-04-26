"use client";

import type { Answer } from "@/types/question";
import type { DiagnosisRecord, DynamicPersonalization } from "@/types/result";

export const SCHEMA_VERSION = 1;
export const MAX_HISTORY = 10;

const KEY_HISTORY = "tcm-app:history:v1";
const KEY_DRAFT = "tcm-app:draft:v1";
const KEY_LAST_PERSONALIZATION = "tcm-app:lastPersonalization:v1";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function loadHistory(): DiagnosisRecord[] {
  if (!isBrowser()) return [];
  const arr = safeParse<unknown[]>(window.localStorage.getItem(KEY_HISTORY)) ?? [];
  const records: DiagnosisRecord[] = [];
  for (const item of arr) {
    if (!item || typeof item !== "object") continue;
    const r = item as Partial<DiagnosisRecord>;
    if (r.id && r.scoring && r.answers && r.createdAt) {
      records.push(r as DiagnosisRecord);
    }
  }
  return records;
}

export function getRecord(id: string): DiagnosisRecord | undefined {
  return loadHistory().find((r) => r.id === id);
}

export function saveRecord(record: DiagnosisRecord): void {
  if (!isBrowser()) return;
  const list = loadHistory();
  const existingIndex = list.findIndex((r) => r.id === record.id);
  if (existingIndex >= 0) {
    list[existingIndex] = record;
  } else {
    list.unshift(record);
  }
  const trimmed = list.slice(0, MAX_HISTORY);
  window.localStorage.setItem(KEY_HISTORY, JSON.stringify(trimmed));
}

export function deleteRecord(id: string): void {
  if (!isBrowser()) return;
  const list = loadHistory().filter((r) => r.id !== id);
  window.localStorage.setItem(KEY_HISTORY, JSON.stringify(list));
}

export function clearHistory(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(KEY_HISTORY);
}

export interface DraftState {
  answers: Answer[];
  updatedAt: string;
}

export function loadDraft(): DraftState | null {
  if (!isBrowser()) return null;
  return safeParse<DraftState>(window.localStorage.getItem(KEY_DRAFT));
}

export function saveDraft(state: DraftState): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(KEY_DRAFT, JSON.stringify(state));
}

export function clearDraft(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(KEY_DRAFT);
}

export function loadLastPersonalization(): DynamicPersonalization | null {
  if (!isBrowser()) return null;
  return safeParse<DynamicPersonalization>(
    window.localStorage.getItem(KEY_LAST_PERSONALIZATION)
  );
}

export function saveLastPersonalization(p: DynamicPersonalization): void {
  if (!isBrowser()) return;
  window.localStorage.setItem(KEY_LAST_PERSONALIZATION, JSON.stringify(p));
}
