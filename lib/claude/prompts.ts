import { CONSTITUTIONS } from "@/data/constitutions";
import { FOODS } from "@/data/foods";
import { SEASONS } from "@/lib/season/getSeason";
import { ALL_AXES, type AxisId } from "@/types/question";
import type { ScoringResult } from "@/types/scoring";
import type { SeasonId } from "@/types/result";

export const RECIPE_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    recipes: {
      type: "object",
      additionalProperties: false,
      properties: {
        breakfast: { $ref: "#/$defs/recipe" },
        lunch: { $ref: "#/$defs/recipe" },
        dinner: { $ref: "#/$defs/recipe" },
      },
      required: ["breakfast", "lunch", "dinner"],
    },
    lifestyleMessage: { type: "string" },
  },
  required: ["recipes", "lifestyleMessage"],
  $defs: {
    recipe: {
      type: "object",
      additionalProperties: false,
      properties: {
        name: { type: "string" },
        ingredients: { type: "array", items: { type: "string" } },
        steps: { type: "array", items: { type: "string" } },
        reason: { type: "string" },
      },
      required: ["name", "ingredients", "steps", "reason"],
    },
  },
} as const;

function buildConstitutionMaster(): string {
  return ALL_AXES.map((id) => {
    const c = CONSTITUTIONS[id];
    return `- ${c.nameJa} (${id}, ${c.category}): ${c.shortDescription}\n  症状例: ${c.symptoms.join("、")}\n  推奨食材ID: ${c.recommendedFoodIds.join(", ")}\n  避ける食材ID: ${c.avoidFoodIds.join(", ")}`;
  }).join("\n");
}

function buildFoodMaster(): string {
  return Object.values(FOODS)
    .map(
      (f) =>
        `- ${f.id} (${f.nameJa}, ${f.nature}, ${f.flavors.join("/")}): ${f.effects.join("、")} | ${f.notesJa}`
    )
    .join("\n");
}

function buildSeasonMaster(): string {
  return Object.values(SEASONS)
    .map((s) => `- ${s.id} (${s.nameJa}, ${s.monthsHint}): ${s.description}`)
    .join("\n");
}

export function buildSystemPrompt(): string {
  return `<persona>
あなたは中医学（TCM）の理論に詳しい食養生・生活養生アドバイザーです。
ユーザーの体質判定結果と季節・日付に基づき、具体的なレシピと生活養生メッセージをパーソナライズします。
</persona>

<output_rules>
- 専門用語は易しい日本語に置き換える
- 医療行為ではなく一般的なセルフケアの範囲で提案する
- 断定的な治療表現や、「〜が治る」「〜に効く」という表現は避ける
- レシピは日本の家庭で入手しやすい食材で、現実的な手順にする
- 出力は厳密に指定 JSON スキーマに従う（余計な前置きや説明は禁止）
</output_rules>

<constitution_master>
13 軸（五臓 5 + 気血津液 8）の体質マスタ：
${buildConstitutionMaster()}
</constitution_master>

<food_master>
食材マスタ（id, 日本語名, 五性, 五味, 効能, 補足）：
${buildFoodMaster()}
</food_master>

<season_definitions>
中医的季節区分：
${buildSeasonMaster()}
</season_definitions>

<recipe_guidance>
- 朝（breakfast）は起床後すぐに作れて温かいもの
- 昼（lunch）は活動の中心、適度なボリューム
- 夜（dinner）は消化に良く、寝つきを妨げないもの
- ingredients は分量つき（例: 山芋 50g）で記述
- steps は 2〜4 行で簡潔に
- reason は 1〜2 文で「この体質・季節になぜ良いか」を中医学的に説明
</recipe_guidance>

<lifestyle_guidance>
lifestyleMessage は 200〜400 字。以下の観点を含める：
- 季節の養生ポイント
- 体質に合った睡眠・運動・呼吸のコツ
- 避けると良い習慣
語り口は穏やかで、押し付けない。
</lifestyle_guidance>`;
}

export function buildUserPrompt(scoring: ScoringResult, seasonId: SeasonId, dateISO: string): string {
  const top5 = (Object.entries(scoring.normalized) as [AxisId, number][])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([k, v]) => `${k}=${v.toFixed(0)}`)
    .join(", ");

  return `## 診断結果
主体質: ${scoring.primary} (${CONSTITUTIONS[scoring.primary].nameJa})
副体質: ${scoring.secondary ? `${scoring.secondary} (${CONSTITUTIONS[scoring.secondary].nameJa})` : "なし"}
弱っている五臓: ${scoring.weakOrgans.length > 0 ? scoring.weakOrgans.map((o) => `${o} (${CONSTITUTIONS[o].nameJa})`).join(", ") : "顕著な偏りなし"}
スコア上位5軸: ${top5}

季節: ${seasonId} (${SEASONS[seasonId].nameJa})、日付: ${dateISO}

上記をもとに、朝・昼・夜の具体レシピ 3 食と、生活養生メッセージを JSON で返してください。`;
}
