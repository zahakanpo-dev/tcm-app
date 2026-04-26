import { NextResponse } from "next/server";
import { generatePersonalization } from "@/lib/claude/client";
import type { ScoringResult } from "@/types/scoring";
import type { SeasonId } from "@/types/result";

export const runtime = "nodejs";

interface RequestBody {
  scoring: ScoringResult;
  seasonId: SeasonId;
  dateISO: string;
}

export async function POST(req: Request) {
  let body: RequestBody;
  try {
    body = (await req.json()) as RequestBody;
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }

  if (!body.scoring || !body.seasonId || !body.dateISO) {
    return NextResponse.json({ error: "missing fields" }, { status: 400 });
  }

  const personalization = await generatePersonalization(body.scoring, body.seasonId, body.dateISO);
  return NextResponse.json(personalization);
}
