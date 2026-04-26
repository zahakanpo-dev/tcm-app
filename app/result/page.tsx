"use client";

import { use } from "react";
import { ResultView } from "./ResultView";

export default function ResultPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = use(searchParams);
  return <ResultView id={id} />;
}
