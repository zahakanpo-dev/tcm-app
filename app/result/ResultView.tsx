"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { CONSTITUTIONS } from "@/data/constitutions";
import { FOODS } from "@/data/foods";
import { ACUPOINTS } from "@/data/acupoints";
import { HERBS } from "@/data/herbs";
import { getSeasonByDate } from "@/lib/season/getSeason";
import { getRecord, saveRecord, saveLastPersonalization } from "@/lib/storage/history";
import { RadarChart } from "@/components/result/RadarChart";
import { ConstitutionPlaceholder } from "@/components/result/ConstitutionPlaceholder";
import type { DiagnosisRecord, DynamicPersonalization, Recipe, SeasonInfo } from "@/types/result";
import type { AxisId } from "@/types/question";

export function ResultView({ id }: { id: string | undefined }) {
  const [record, setRecord] = useState<DiagnosisRecord | null>(null);
  const [personalization, setPersonalization] = useState<DynamicPersonalization | null>(null);
  const [loadingPersonalization, setLoadingPersonalization] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (!id) {
      setHydrated(true);
      return;
    }
    const r = getRecord(id);
    setRecord(r ?? null);
    setHydrated(true);
  }, [id]);

  useEffect(() => {
    if (!record) return;
    let cancelled = false;
    setLoadingPersonalization(true);
    const season = getSeasonByDate(new Date());
    fetch("/api/personalize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        scoring: record.scoring,
        seasonId: season.id,
        dateISO: new Date().toISOString().slice(0, 10),
      }),
    })
      .then((res) => res.json() as Promise<DynamicPersonalization>)
      .then((data) => {
        if (cancelled) return;
        setPersonalization(data);
        saveLastPersonalization(data);
        const updated: DiagnosisRecord = { ...record, personalization: data };
        saveRecord(updated);
        setRecord(updated);
      })
      .catch((err) => {
        console.error("personalization fetch failed", err);
      })
      .finally(() => {
        if (!cancelled) setLoadingPersonalization(false);
      });
    return () => {
      cancelled = true;
    };
  }, [record?.id]);

  if (!hydrated) {
    return <div className="text-muted">読み込み中…</div>;
  }
  if (!id || !record) {
    return (
      <div className="rounded-2xl border border-sand-400 bg-paper p-6 text-center text-muted">
        <p>結果が見つかりません。</p>
        <Link href="/diagnose" className="inline-block mt-3 text-clay hover:underline">
          診断をやり直す
        </Link>
      </div>
    );
  }

  const { scoring } = record;
  const primary = CONSTITUTIONS[scoring.primary];
  const secondary = scoring.secondary ? CONSTITUTIONS[scoring.secondary] : null;
  const weakOrgans = scoring.weakOrgans.map((o) => CONSTITUTIONS[o]);
  const season = getSeasonByDate(new Date(record.createdAt));

  return (
    <div className="space-y-8">
      <header>
        <p className="text-xs text-muted">
          診断日: {new Date(record.createdAt).toLocaleString("ja-JP")} ／ 季節: {season.nameJa}
        </p>
        <h1 className="mt-1 text-2xl font-bold text-ink">あなたの体質傾向</h1>
      </header>

      <section className="rounded-2xl border border-sand-400 bg-paper p-5 shadow-sm">
        <div className="grid sm:grid-cols-2 gap-5 items-center">
          <div>
            <RadarChart scores={scoring.normalized} />
          </div>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="shrink-0 w-20 h-20 rounded-xl bg-sand overflow-hidden flex items-center justify-center">
                {primary.illustration ? (
                  <Image
                    src={primary.illustration}
                    alt=""
                    width={80}
                    height={80}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <ConstitutionPlaceholder axis={primary.id} size={80} />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted">主体質</p>
                <p className="text-xl font-semibold text-clay leading-tight">{primary.nameJa}</p>
                <p className="text-sm text-muted">{primary.shortDescription}</p>
              </div>
            </div>
            {secondary && (
              <div>
                <p className="text-xs text-muted">副体質</p>
                <p className="text-base font-medium text-ink">
                  {secondary.nameJa}
                  <span className="text-sm text-muted ml-2">{secondary.shortDescription}</span>
                </p>
              </div>
            )}
            <div>
              <p className="text-xs text-muted">弱っている五臓</p>
              {weakOrgans.length > 0 ? (
                <ul className="text-sm text-ink space-y-0.5 mt-0.5">
                  {weakOrgans.map((o) => (
                    <li key={o.id}>
                      ・<span className="font-medium">{o.nameJa}</span>
                      <span className="text-muted ml-2 text-xs">{o.shortDescription}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted">顕著な偏りはありません</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-sand-400 bg-paper p-5 shadow-sm">
        <h2 className="font-semibold text-ink mb-2">体質の特徴</h2>
        <p className="text-sm text-warm leading-relaxed whitespace-pre-line">
          {primary.longDescription}
        </p>
        <div className="mt-3 grid sm:grid-cols-2 gap-3 text-sm">
          <div>
            <p className="font-medium text-ink">よく見られる症状</p>
            <ul className="mt-1 text-muted space-y-0.5">
              {primary.symptoms.map((s) => (
                <li key={s}>・{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-medium text-ink">主な原因・背景</p>
            <ul className="mt-1 text-muted space-y-0.5">
              {primary.causes.map((c) => (
                <li key={c}>・{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FoodSection
        recommendedIds={primary.recommendedFoodIds}
        avoidIds={primary.avoidFoodIds}
        personalization={personalization}
        loading={loadingPersonalization}
      />

      <LifestyleSection personalization={personalization} loading={loadingPersonalization} seasonInfo={season} />

      <AcupointHerbSection
        acupointIds={primary.acupointIds}
        herbIds={primary.herbIds}
      />

      <div className="flex flex-wrap gap-3 justify-center pt-4">
        <Link
          href="/diagnose"
          className="rounded-full border border-sand-400 bg-paper px-5 py-2 text-sm text-warm hover:bg-sand"
        >
          もう一度診断する
        </Link>
        <Link
          href="/history"
          className="rounded-full bg-clay px-5 py-2 text-sm font-semibold text-paper hover:bg-clay-700"
        >
          履歴を見る
        </Link>
      </div>
    </div>
  );
}

function FoodSection({
  recommendedIds,
  avoidIds,
  personalization,
  loading,
}: {
  recommendedIds: string[];
  avoidIds: string[];
  personalization: DynamicPersonalization | null;
  loading: boolean;
}) {
  return (
    <section className="rounded-2xl border border-sand-400 bg-paper p-5 shadow-sm">
      <h2 className="font-semibold text-ink mb-3">食養生</h2>
      <div className="grid sm:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="font-medium text-clay mb-1.5">おすすめの食材</p>
          <ul className="space-y-1 text-warm">
            {recommendedIds.map((id) => {
              const f = FOODS[id];
              if (!f) return null;
              return (
                <li key={id}>
                  ・<span className="font-medium">{f.nameJa}</span>
                  <span className="text-xs text-muted ml-1.5">
                    {f.nature} ／ {f.effects.slice(0, 2).join("・")}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <p className="font-medium text-danger mb-1.5">控えめにしたい食材</p>
          <ul className="space-y-1 text-warm">
            {avoidIds.map((id) => {
              const f = FOODS[id];
              if (!f) return null;
              return (
                <li key={id}>
                  ・<span className="font-medium">{f.nameJa}</span>
                  <span className="text-xs text-muted ml-1.5">{f.notesJa}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="mt-5 pt-5 border-t border-sand-300">
        <p className="font-medium text-ink mb-2">あなた向けの今日の献立</p>
        {loading && (
          <div className="text-sm text-muted animate-pulse">献立を組み立て中…</div>
        )}
        {personalization && (
          <>
            <RecipeCards recipes={personalization.recipes} />
            <SourceBadge personalization={personalization} />
          </>
        )}
      </div>
    </section>
  );
}

function RecipeCards({ recipes }: { recipes: { breakfast: Recipe; lunch: Recipe; dinner: Recipe } }) {
  const meals: { key: keyof typeof recipes; label: string }[] = [
    { key: "breakfast", label: "朝" },
    { key: "lunch", label: "昼" },
    { key: "dinner", label: "夜" },
  ];
  return (
    <div className="grid md:grid-cols-3 gap-3">
      {meals.map(({ key, label }) => {
        const r = recipes[key];
        return (
          <div key={key} className="rounded-xl border border-sand-400 bg-cream p-3 text-sm">
            <p className="text-xs text-clay font-semibold">{label}</p>
            <p className="font-medium text-ink mt-0.5">{r.name}</p>
            <p className="text-xs text-muted mt-1">{r.reason}</p>
            <details className="mt-2 text-xs text-warm">
              <summary className="cursor-pointer text-muted hover:text-clay">材料・作り方</summary>
              <div className="mt-1.5 space-y-1.5">
                <div>
                  <p className="font-medium">材料</p>
                  <ul className="ml-3 list-disc">
                    {r.ingredients.map((i, idx) => (
                      <li key={idx}>{i}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-medium">作り方</p>
                  <ol className="ml-3 list-decimal">
                    {r.steps.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </details>
          </div>
        );
      })}
    </div>
  );
}

function LifestyleSection({
  personalization,
  loading,
  seasonInfo,
}: {
  personalization: DynamicPersonalization | null;
  loading: boolean;
  seasonInfo: SeasonInfo;
}) {
  return (
    <section className="rounded-2xl border border-sand-400 bg-paper p-5 shadow-sm">
      <div className="flex items-start gap-3 mb-2">
        {seasonInfo.illustration && (
          <Image
            src={seasonInfo.illustration}
            alt=""
            width={64}
            height={64}
            className="w-16 h-16 object-contain shrink-0"
          />
        )}
        <div>
          <h2 className="font-semibold text-ink">
            生活養生 <span className="text-xs text-muted ml-2">／ {seasonInfo.nameJa}（{seasonInfo.monthsHint}）</span>
          </h2>
          <p className="text-xs text-muted mt-0.5">{seasonInfo.description}</p>
        </div>
      </div>
      {loading && <div className="text-sm text-muted animate-pulse">提案を準備中…</div>}
      {personalization && (
        <>
          <p className="text-sm text-warm leading-relaxed whitespace-pre-line">
            {personalization.lifestyleMessage}
          </p>
          <SourceBadge personalization={personalization} />
        </>
      )}
    </section>
  );
}

function AcupointHerbSection({
  acupointIds,
  herbIds,
}: {
  acupointIds: string[];
  herbIds: string[];
}) {
  return (
    <section className="rounded-2xl border border-sand-400 bg-paper p-5 shadow-sm">
      <div className="rounded-xl border border-warn bg-warn-soft p-3 text-xs text-warn-text mb-4">
        以下の情報は参考用です。実施・服用前に医師・薬剤師・鍼灸師にご相談ください。漢方は処方名のみ示しており、用法用量は記載しません。
      </div>
      <h2 className="font-semibold text-ink mb-3">ツボ・参考漢方</h2>
      <div className="grid sm:grid-cols-2 gap-5 text-sm">
        <div>
          <p className="font-medium text-ink mb-1.5">参考のツボ</p>
          <ul className="space-y-2">
            {acupointIds.map((id) => {
              const a = ACUPOINTS[id];
              if (!a) return null;
              return (
                <li key={id}>
                  <p className="font-medium text-ink">{a.nameJa}</p>
                  <p className="text-xs text-muted">{a.location}</p>
                  <p className="text-xs text-muted mt-0.5">効能: {a.effects.join("、")}</p>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <p className="font-medium text-ink mb-1.5">参考の漢方処方</p>
          <ul className="space-y-2">
            {herbIds.map((id) => {
              const h = HERBS[id];
              if (!h) return null;
              return (
                <li key={id}>
                  <p className="font-medium text-ink">{h.nameJa}</p>
                  <p className="text-xs text-muted">{h.summary}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SourceBadge({ personalization }: { personalization: DynamicPersonalization }) {
  if (personalization.source === "ai") {
    return (
      <p className="mt-3 text-[10px] text-muted/70">
        AI 生成 ({personalization.model}) ／ {new Date(personalization.generatedAt).toLocaleString("ja-JP")}
      </p>
    );
  }
  return (
    <p className="mt-3 text-[10px] text-warn-text">
      ※ AI 生成は今回利用できなかったため、一般的な参考提案を表示しています。
    </p>
  );
}

// Suppress unused warning — type imported for completeness
export type { AxisId };
