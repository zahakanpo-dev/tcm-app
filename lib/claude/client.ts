import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { getFallback } from "@/data/fallback";
import type { ScoringResult } from "@/types/scoring";
import type { DynamicPersonalization, SeasonId } from "@/types/result";
import { RECIPE_SCHEMA, buildSystemPrompt, buildUserPrompt } from "./prompts";

const MODEL = process.env.ANTHROPIC_MODEL ?? "claude-sonnet-4-6";
const MAX_TOKENS = 4096;

let cachedClient: Anthropic | null = null;
function getClient(): Anthropic | null {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  if (!cachedClient) cachedClient = new Anthropic();
  return cachedClient;
}

export async function generatePersonalization(
  scoring: ScoringResult,
  seasonId: SeasonId,
  dateISO: string
): Promise<DynamicPersonalization> {
  const client = getClient();

  if (!client) {
    return buildFallback(scoring, "fallback");
  }

  try {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      system: [
        {
          type: "text",
          text: buildSystemPrompt(),
          cache_control: { type: "ephemeral" },
        },
      ],
      output_config: {
        format: {
          type: "json_schema",
          schema: RECIPE_SCHEMA,
        },
      },
      messages: [
        {
          role: "user",
          content: buildUserPrompt(scoring, seasonId, dateISO),
        },
      ],
    } as Anthropic.MessageCreateParamsNonStreaming);

    const textBlock = response.content.find((b) => b.type === "text");
    if (!textBlock || textBlock.type !== "text") throw new Error("no text block in response");

    const parsed = JSON.parse(textBlock.text) as {
      recipes: DynamicPersonalization["recipes"];
      lifestyleMessage: string;
    };

    return {
      recipes: parsed.recipes,
      lifestyleMessage: parsed.lifestyleMessage,
      source: "ai",
      generatedAt: new Date().toISOString(),
      model: MODEL,
    };
  } catch (err) {
    console.error("[claude] personalization failed, using fallback:", err);
    return buildFallback(scoring, "fallback");
  }
}

function buildFallback(scoring: ScoringResult, source: "fallback"): DynamicPersonalization {
  const fb = getFallback(scoring.primary);
  return {
    recipes: fb.recipes,
    lifestyleMessage: fb.lifestyleMessage,
    source,
    generatedAt: new Date().toISOString(),
    model: "fallback",
  };
}
