"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSTITUTIONS } from "@/data/constitutions";
import { loadHistory, deleteRecord } from "@/lib/storage/history";
import type { DiagnosisRecord } from "@/types/result";

export default function HistoryPage() {
  const [records, setRecords] = useState<DiagnosisRecord[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setRecords(loadHistory());
    setHydrated(true);
  }, []);

  function onDelete(id: string) {
    if (!confirm("この診断履歴を削除しますか？")) return;
    deleteRecord(id);
    setRecords(loadHistory());
  }

  if (!hydrated) return <div className="text-muted">読み込み中…</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-ink">診断履歴</h1>
      {records.length === 0 ? (
        <div className="rounded-2xl border border-sand-400 bg-paper p-6 text-center text-muted">
          <p>まだ履歴がありません。</p>
          <Link
            href="/diagnose"
            className="inline-block mt-3 rounded-full bg-clay px-5 py-2 text-sm font-semibold text-paper hover:bg-clay-700"
          >
            診断を始める
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {records.map((r) => {
            const primary = CONSTITUTIONS[r.scoring.primary];
            const secondary = r.scoring.secondary ? CONSTITUTIONS[r.scoring.secondary] : null;
            return (
              <li
                key={r.id}
                className="rounded-2xl border border-sand-400 bg-paper p-4 shadow-sm flex items-center justify-between gap-3"
              >
                <Link href={`/result?id=${r.id}`} className="flex-1 min-w-0">
                  <p className="text-xs text-muted">
                    {new Date(r.createdAt).toLocaleString("ja-JP")}
                  </p>
                  <p className="font-semibold text-ink mt-0.5">
                    {primary.nameJa}
                    {secondary && (
                      <span className="text-sm text-muted font-normal ml-2">
                        ＋ {secondary.nameJa}
                      </span>
                    )}
                  </p>
                </Link>
                <button
                  type="button"
                  onClick={() => onDelete(r.id)}
                  className="text-xs text-muted/70 hover:text-danger px-2 py-1"
                >
                  削除
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <p className="text-xs text-muted/70 pt-2">
        履歴は最新 10 件まで、このブラウザ内のみに保存されます。
      </p>
    </div>
  );
}
