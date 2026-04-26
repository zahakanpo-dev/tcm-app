import type { SeasonId, SeasonInfo } from "@/types/result";

export function getSeasonByDate(date: Date = new Date()): SeasonInfo {
  const m = date.getMonth() + 1;
  let id: SeasonId;
  if (m >= 2 && m <= 4) id = "spring";
  else if (m >= 5 && m <= 6) id = "summer";
  else if (m === 7 || m === 8) id = "long_summer";
  else if (m >= 9 && m <= 10) id = "autumn";
  else id = "winter";

  return SEASONS[id];
}

export const SEASONS: Record<SeasonId, SeasonInfo> = {
  spring: {
    id: "spring",
    nameJa: "春",
    monthsHint: "2〜4 月",
    description:
      "肝の季節。気の巡りが活発になり、ストレスや感情の影響を受けやすい時期。新芽の野菜や香りの良い食材が向く。",
    illustration: "/illust/season_spring.png",
  },
  summer: {
    id: "summer",
    nameJa: "晩春〜初夏",
    monthsHint: "5〜6 月",
    description:
      "心の季節への入口。陽気が強まり汗で陰を消耗しやすい。苦味のある葉物・適度に冷やす食材が向く。",
    illustration: "/illust/season_summer.png",
  },
  long_summer: {
    id: "long_summer",
    nameJa: "長夏（梅雨〜盛夏）",
    monthsHint: "7〜8 月",
    description:
      "脾の季節。湿気が脾を弱める時期。利水・健脾の食材（はと麦・冬瓜・小豆）と冷たい物の取り過ぎ注意。",
    illustration: "/illust/season_long_summer.png",
  },
  autumn: {
    id: "autumn",
    nameJa: "秋",
    monthsHint: "9〜10 月",
    description:
      "肺の季節。乾燥が肺を傷めやすい。白い食材（百合根・梨・大根・豆腐）で潤いを補う。",
    illustration: "/illust/season_autumn.png",
  },
  winter: {
    id: "winter",
    nameJa: "冬",
    monthsHint: "11〜1 月",
    description:
      "腎の季節。蓄える季節。黒い食材・温める食材で腎を養い、過労を避けて休息を厚く。",
    illustration: "/illust/season_winter.png",
  },
};
