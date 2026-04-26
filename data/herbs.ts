import type { Herb } from "@/types/constitution";

export const HERBS: Record<string, Herb> = {
  hochuekkito: {
    id: "hochuekkito",
    nameJa: "補中益気湯",
    applicableAxes: ["qi_deficiency", "spleen", "lung"],
    summary: "脾胃の気を補う代表処方。慢性的な疲労感・食欲不振の参考処方。",
  },
  shikunshito: {
    id: "shikunshito",
    nameJa: "四君子湯",
    applicableAxes: ["qi_deficiency", "spleen"],
    summary: "脾気虚の基本処方。胃腸虚弱・倦怠感の参考処方。",
  },
  rikkunshito: {
    id: "rikkunshito",
    nameJa: "六君子湯",
    applicableAxes: ["qi_deficiency", "spleen", "phlegm_dampness"],
    summary: "脾気虚 + 痰湿。胃のつかえ・食欲不振の参考処方。",
  },
  shimotsuto: {
    id: "shimotsuto",
    nameJa: "四物湯",
    applicableAxes: ["blood_deficiency", "liver"],
    summary: "血虚の基本処方。婦人科症状・顔色不良の参考処方。",
  },
  ninjinyoeito: {
    id: "ninjinyoeito",
    nameJa: "人参養栄湯",
    applicableAxes: ["qi_deficiency", "blood_deficiency"],
    summary: "気血両虚の参考処方。長引く疲労・術後の体力回復に。",
  },
  kamishoyosan: {
    id: "kamishoyosan",
    nameJa: "加味逍遙散",
    applicableAxes: ["qi_stagnation", "liver", "blood_deficiency"],
    summary: "肝気鬱結 + 血虚 + 軽い熱。月経前のイライラ・PMS の参考処方。",
  },
  hangekobokuto: {
    id: "hangekobokuto",
    nameJa: "半夏厚朴湯",
    applicableAxes: ["qi_stagnation", "phlegm_dampness"],
    summary: "気滞 + 痰湿。喉のつかえ感・不安感の参考処方。",
  },
  keishibukuryogan: {
    id: "keishibukuryogan",
    nameJa: "桂枝茯苓丸",
    applicableAxes: ["blood_stasis"],
    summary: "瘀血の代表処方。月経痛・冷え性・肩こりの参考処方。",
  },
  tokakujokito: {
    id: "tokakujokito",
    nameJa: "桃核承気湯",
    applicableAxes: ["blood_stasis", "damp_heat"],
    summary: "強い瘀血 + 熱。便秘や月経痛の参考処方。体力ある人向け。",
  },
  rokumigan: {
    id: "rokumigan",
    nameJa: "六味丸",
    applicableAxes: ["yin_deficiency", "kidney"],
    summary: "腎陰虚の基本処方。のぼせ・口渇・腰のだるさの参考処方。",
  },
  hachimijiogan: {
    id: "hachimijiogan",
    nameJa: "八味地黄丸",
    applicableAxes: ["yang_deficiency", "kidney"],
    summary: "腎陽虚の基本処方。下半身の冷え・夜間頻尿の参考処方。",
  },
  goreisan: {
    id: "goreisan",
    nameJa: "五苓散",
    applicableAxes: ["phlegm_dampness", "spleen"],
    summary: "水滞の代表処方。むくみ・頭痛・二日酔いの参考処方。",
  },
  inchinkoto: {
    id: "inchinkoto",
    nameJa: "茵蔯蒿湯",
    applicableAxes: ["damp_heat"],
    summary: "湿熱の代表処方。皮膚の湿疹・黄疸傾向の参考処方。",
  },
  tenoshinkanto: {
    id: "tenoshinkanto",
    nameJa: "天王補心丹",
    applicableAxes: ["yin_deficiency", "heart"],
    summary: "心陰虚。不眠・動悸・健忘の参考処方。",
  },
};

export function getHerb(id: string): Herb | undefined {
  return HERBS[id];
}
