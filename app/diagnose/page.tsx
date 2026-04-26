"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { nanoid } from "nanoid";
import { QUESTIONS } from "@/data/questions";
import { scoreAnswers } from "@/lib/scoring";
import { saveDraft, loadDraft, clearDraft, saveRecord } from "@/lib/storage/history";
import { LIKERT_LABELS, type Answer, type LikertValue } from "@/types/question";
import type { DiagnosisRecord } from "@/types/result";
import { SCHEMA_VERSION } from "@/lib/storage/history";

const PAGE_SIZE = 5;

export default function DiagnosePage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, LikertValue>>({});
  const [pageIdx, setPageIdx] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const draft = loadDraft();
    if (draft) {
      const map: Record<string, LikertValue> = {};
      for (const a of draft.answers) map[a.questionId] = a.value;
      setAnswers(map);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const arr: Answer[] = Object.entries(answers).map(([questionId, value]) => ({
      questionId,
      value,
    }));
    saveDraft({ answers: arr, updatedAt: new Date().toISOString() });
  }, [answers, hydrated]);

  const totalPages = Math.ceil(QUESTIONS.length / PAGE_SIZE);
  const pageQuestions = QUESTIONS.slice(pageIdx * PAGE_SIZE, (pageIdx + 1) * PAGE_SIZE);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === QUESTIONS.length;
  const pageAllAnswered = pageQuestions.every((q) => answers[q.id] !== undefined);

  const progress = useMemo(
    () => Math.round((answeredCount / QUESTIONS.length) * 100),
    [answeredCount]
  );

  function setValue(qid: string, value: LikertValue) {
    setAnswers((prev) => ({ ...prev, [qid]: value }));
  }

  function next() {
    if (pageIdx < totalPages - 1) {
      setPageIdx((p) => p + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function prev() {
    if (pageIdx > 0) {
      setPageIdx((p) => p - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function submit() {
    if (!allAnswered) return;
    const arr: Answer[] = QUESTIONS.map((q) => ({ questionId: q.id, value: answers[q.id]! }));
    const scoring = scoreAnswers(arr);
    const record: DiagnosisRecord = {
      id: nanoid(10),
      scoring,
      answers: arr,
      schemaVersion: SCHEMA_VERSION,
      createdAt: new Date().toISOString(),
    };
    saveRecord(record);
    clearDraft();
    router.push(`/result?id=${record.id}`);
  }

  function resetAll() {
    if (!confirm("回答を全部リセットしますか？")) return;
    setAnswers({});
    setPageIdx(0);
    clearDraft();
  }

  return (
    <div className="space-y-6">
      <div className="sticky top-0 -mx-4 px-4 pt-2 pb-3 bg-cream/95 backdrop-blur z-10 border-b border-sand-400">
        <div className="flex items-baseline justify-between text-sm">
          <span className="text-warm font-medium">
            ページ {pageIdx + 1} / {totalPages}
          </span>
          <span className="text-muted">
            回答済み {answeredCount} / {QUESTIONS.length}
          </span>
        </div>
        <div className="h-2 bg-sand rounded-full mt-2 overflow-hidden">
          <div
            className="h-full bg-clay transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <ul className="space-y-5">
        {pageQuestions.map((q, i) => {
          const qNum = pageIdx * PAGE_SIZE + i + 1;
          const value = answers[q.id];
          return (
            <li
              key={q.id}
              className="rounded-2xl border border-sand-400 bg-paper p-5 shadow-sm"
            >
              <p className="font-medium text-ink leading-relaxed">
                <span className="text-clay font-semibold mr-2">Q{qNum}.</span>
                {q.text}
              </p>
              <div className="mt-4 grid grid-cols-5 gap-2">
                {([1, 2, 3, 4, 5] as LikertValue[]).map((v) => {
                  const selected = value === v;
                  return (
                    <button
                      type="button"
                      key={v}
                      onClick={() => setValue(q.id, v)}
                      className={`flex flex-col items-center rounded-xl border px-2 py-2.5 text-xs leading-tight transition ${
                        selected
                          ? "border-clay bg-clay text-paper shadow"
                          : "border-sand-400 bg-sand text-muted hover:border-clay/50 hover:bg-clay-100"
                      }`}
                    >
                      <span className={`text-lg font-bold ${selected ? "text-paper" : "text-warm"}`}>{v}</span>
                      <span className="mt-0.5 text-[10px] leading-tight text-center">
                        {LIKERT_LABELS[v]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={prev}
            disabled={pageIdx === 0}
            className="rounded-full border border-sand-400 bg-paper px-4 py-2 text-sm font-medium text-warm disabled:opacity-40 hover:bg-sand"
          >
            ← 戻る
          </button>
          {pageIdx < totalPages - 1 ? (
            <button
              type="button"
              onClick={next}
              disabled={!pageAllAnswered}
              className="rounded-full bg-clay px-5 py-2 text-sm font-semibold text-paper disabled:opacity-40 hover:bg-clay-700"
            >
              次へ →
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={!allAnswered}
              className="rounded-full bg-clay px-6 py-2 text-sm font-semibold text-paper disabled:opacity-40 hover:bg-clay-700"
            >
              診断結果を見る
            </button>
          )}
        </div>
        <div className="flex gap-2 text-xs">
          <button type="button" onClick={resetAll} className="text-muted hover:text-danger">
            リセット
          </button>
          <Link href="/" className="text-muted hover:text-clay">
            トップへ
          </Link>
        </div>
      </div>
    </div>
  );
}
