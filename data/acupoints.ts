import type { Acupoint } from "@/types/constitution";

export const ACUPOINTS: Record<string, Acupoint> = {
  zusanli: {
    id: "zusanli",
    nameJa: "足三里（あしさんり）",
    meridian: "足陽明胃経",
    location: "膝の皿の外下にある凹みから指 4 本下、すねの外側。",
    effects: ["脾胃を整える", "気血を補う", "全身の倦怠感に"],
  },
  qihai: {
    id: "qihai",
    nameJa: "気海（きかい）",
    meridian: "任脈",
    location: "おへその真下、指 2 本ぶん下。",
    effects: ["元気を補う", "下腹部の冷えに"],
  },
  guanyuan: {
    id: "guanyuan",
    nameJa: "関元（かんげん）",
    meridian: "任脈",
    location: "おへその真下、指 4 本ぶん下。",
    effects: ["腎を補う", "陽気を温める", "婦人科症状に"],
  },
  sanyinjiao: {
    id: "sanyinjiao",
    nameJa: "三陰交（さんいんこう）",
    meridian: "足太陰脾経",
    location: "内くるぶしの上、指 4 本ぶん。脛骨の後ろ縁。",
    effects: ["血を養う", "婦人科全般", "むくみに"],
  },
  taichong: {
    id: "taichong",
    nameJa: "太衝（たいしょう）",
    meridian: "足厥陰肝経",
    location: "足の親指と人差し指の骨が交わる手前のくぼみ。",
    effects: ["肝の気を巡らせる", "ストレス・イライラに"],
  },
  hegu: {
    id: "hegu",
    nameJa: "合谷（ごうこく）",
    meridian: "手陽明大腸経",
    location: "手の親指と人差し指の骨の合流部、人差し指側のくぼみ。",
    effects: ["気の巡り", "頭痛・歯痛・ストレスに"],
  },
  neiguan: {
    id: "neiguan",
    nameJa: "内関（ないかん）",
    meridian: "手厥陰心包経",
    location: "手首の内側のしわから指 3 本ぶん肘側、2 本の腱の間。",
    effects: ["心を落ち着ける", "動悸・不安・吐き気に"],
  },
  shenmen: {
    id: "shenmen",
    nameJa: "神門（しんもん）",
    meridian: "手少陰心経",
    location: "手首の内側、小指側のしわのくぼみ。",
    effects: ["不眠・不安・動悸に"],
  },
  taixi: {
    id: "taixi",
    nameJa: "太渓（たいけい）",
    meridian: "足少陰腎経",
    location: "内くるぶしとアキレス腱の間のくぼみ。",
    effects: ["腎陰・腎陽を補う", "腰のだるさ・冷えに"],
  },
  yongquan: {
    id: "yongquan",
    nameJa: "湧泉（ゆうせん）",
    meridian: "足少陰腎経",
    location: "足裏、土踏まずのやや前、指を曲げてくぼむ所。",
    effects: ["腎を補う", "冷え・不眠に"],
  },
  fenglong: {
    id: "fenglong",
    nameJa: "豊隆（ほうりゅう）",
    meridian: "足陽明胃経",
    location: "膝の皿の下と外くるぶしの中間、すねの外側。",
    effects: ["痰湿を化す", "頭重・むくみに"],
  },
  yinlingquan: {
    id: "yinlingquan",
    nameJa: "陰陵泉（いんりょうせん）",
    meridian: "足太陰脾経",
    location: "膝の内側、脛骨の上端のくぼみ。",
    effects: ["利水", "むくみ・湿熱に"],
  },
  feishu: {
    id: "feishu",
    nameJa: "肺兪（はいゆ）",
    meridian: "足太陽膀胱経",
    location: "背中、第 3 胸椎の左右、指 2 本ぶん外側。",
    effects: ["肺を補う", "呼吸器症状に"],
  },
  pishu: {
    id: "pishu",
    nameJa: "脾兪（ひゆ）",
    meridian: "足太陽膀胱経",
    location: "背中、第 11 胸椎の左右、指 2 本ぶん外側。",
    effects: ["脾を補う", "消化不良・倦怠感に"],
  },
};

export function getAcupoint(id: string): Acupoint | undefined {
  return ACUPOINTS[id];
}
