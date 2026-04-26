import type { Question } from "@/types/question";

export const QUESTIONS: Question[] = [
  // === 五臓 ===
  // 肝
  { id: "Q01", text: "ちょっとしたことでイライラする・怒りっぽい", category: "mental",
    weights: [{ axis: "liver", weight: 2 }, { axis: "qi_stagnation", weight: 1 }] },
  { id: "Q02", text: "目が疲れやすい・かすみ目になる", category: "physical",
    weights: [{ axis: "liver", weight: 2 }, { axis: "blood_deficiency", weight: 1 }] },
  { id: "Q03", text: "月経前に乳房が張る、または PMS が辛い（女性）／ストレスで体調を崩しやすい（男性）", category: "physical",
    weights: [{ axis: "liver", weight: 2 }, { axis: "qi_stagnation", weight: 1 }] },

  // 心
  { id: "Q04", text: "ドキドキと動悸を感じることがある", category: "physical",
    weights: [{ axis: "heart", weight: 2 }] },
  { id: "Q05", text: "夜中に何度も目が覚める・夢が多い", category: "physical",
    weights: [{ axis: "heart", weight: 2 }, { axis: "yin_deficiency", weight: 1 }] },
  { id: "Q06", text: "不安感や物忘れが気になる", category: "mental",
    weights: [{ axis: "heart", weight: 2 }] },

  // 脾
  { id: "Q07", text: "食後に強い眠気が来る・お腹が張る", category: "physical",
    weights: [{ axis: "spleen", weight: 2 }, { axis: "phlegm_dampness", weight: 1 }] },
  { id: "Q08", text: "軟便気味・お腹を下しやすい", category: "physical",
    weights: [{ axis: "spleen", weight: 2 }] },
  { id: "Q09", text: "食欲がない、または胃もたれしやすい", category: "physical",
    weights: [{ axis: "spleen", weight: 2 }, { axis: "qi_deficiency", weight: 1 }] },

  // 肺
  { id: "Q10", text: "風邪をひきやすく、治りにくい", category: "physical",
    weights: [{ axis: "lung", weight: 2 }, { axis: "qi_deficiency", weight: 1 }] },
  { id: "Q11", text: "乾燥肌・かかとや唇が乾きやすい", category: "appearance",
    weights: [{ axis: "lung", weight: 2 }, { axis: "yin_deficiency", weight: 1 }] },
  { id: "Q12", text: "鼻炎・花粉症・喘息などのアレルギー症状がある", category: "physical",
    weights: [{ axis: "lung", weight: 2 }] },

  // 腎
  { id: "Q13", text: "腰や膝がだるい・力が入らない", category: "physical",
    weights: [{ axis: "kidney", weight: 2 }] },
  { id: "Q14", text: "夜中にトイレで起きることが多い", category: "physical",
    weights: [{ axis: "kidney", weight: 2 }, { axis: "yang_deficiency", weight: 1 }] },
  { id: "Q15", text: "耳鳴りがある／白髪・抜け毛が気になる", category: "appearance",
    weights: [{ axis: "kidney", weight: 2 }] },

  // === 気血津液 ===
  // 気虚
  { id: "Q16", text: "少し動いただけで疲れる・体力に自信がない", category: "physical",
    weights: [{ axis: "qi_deficiency", weight: 2 }, { axis: "lung", weight: 1 }] },
  { id: "Q17", text: "階段を上るとすぐ息切れする", category: "physical",
    weights: [{ axis: "qi_deficiency", weight: 2 }] },
  { id: "Q18", text: "じっとしていても汗をかきやすい（自汗）", category: "physical",
    weights: [{ axis: "qi_deficiency", weight: 2 }] },
  { id: "Q19", text: "声が小さく、長く話すと疲れる", category: "physical",
    weights: [{ axis: "qi_deficiency", weight: 2 }] },

  // 気滞
  { id: "Q20", text: "ため息をよくつく", category: "mental",
    weights: [{ axis: "qi_stagnation", weight: 2 }] },
  { id: "Q21", text: "喉に何かが詰まったような感覚がある", category: "physical",
    weights: [{ axis: "qi_stagnation", weight: 2 }, { axis: "phlegm_dampness", weight: 1 }] },
  { id: "Q22", text: "胸や脇腹が張って苦しい感じがある", category: "physical",
    weights: [{ axis: "qi_stagnation", weight: 2 }] },
  { id: "Q23", text: "感情の起伏が大きく、気分が落ち込みやすい", category: "mental",
    weights: [{ axis: "qi_stagnation", weight: 2 }, { axis: "liver", weight: 1 }] },

  // 血虚
  { id: "Q24", text: "顔色が青白い、または黄色っぽい", category: "appearance",
    weights: [{ axis: "blood_deficiency", weight: 2 }, { axis: "spleen", weight: 1 }] },
  { id: "Q25", text: "爪が薄くもろい・縦線が入る", category: "appearance",
    weights: [{ axis: "blood_deficiency", weight: 2 }] },
  { id: "Q26", text: "髪がパサつく・抜け毛が増えた", category: "appearance",
    weights: [{ axis: "blood_deficiency", weight: 2 }] },
  { id: "Q27", text: "立ちくらみ・めまいを感じやすい", category: "physical",
    weights: [{ axis: "blood_deficiency", weight: 2 }] },

  // 血瘀
  { id: "Q28", text: "慢性的な肩こり・頭痛がある", category: "physical",
    weights: [{ axis: "blood_stasis", weight: 2 }] },
  { id: "Q29", text: "月経痛が強い、または経血に塊が混じる（女性）／血行不良で痛みやすい（男性）", category: "physical",
    weights: [{ axis: "blood_stasis", weight: 2 }] },
  { id: "Q30", text: "舌の色が紫っぽい、または舌の裏の静脈が太く青黒い", category: "appearance",
    weights: [{ axis: "blood_stasis", weight: 2 }] },
  { id: "Q31", text: "目の下にクマがある／刺すような痛みを感じる箇所がある", category: "appearance",
    weights: [{ axis: "blood_stasis", weight: 2 }] },

  // 陰虚
  { id: "Q32", text: "手足がほてる・のぼせを感じる", category: "physical",
    weights: [{ axis: "yin_deficiency", weight: 2 }] },
  { id: "Q33", text: "寝汗をかく", category: "physical",
    weights: [{ axis: "yin_deficiency", weight: 2 }] },
  { id: "Q34", text: "口やのどが渇きやすく、冷たい飲み物を欲する", category: "physical",
    weights: [{ axis: "yin_deficiency", weight: 2 }] },
  { id: "Q35", text: "便秘がち、または尿が少なく濃い", category: "physical",
    weights: [{ axis: "yin_deficiency", weight: 2 }] },

  // 陽虚
  { id: "Q36", text: "手足が冷える・冷え性である", category: "physical",
    weights: [{ axis: "yang_deficiency", weight: 2 }, { axis: "kidney", weight: 1 }] },
  { id: "Q37", text: "寒がりで温かい飲食物を好む", category: "physical",
    weights: [{ axis: "yang_deficiency", weight: 2 }] },
  { id: "Q38", text: "下痢をしやすい、または朝方にお腹を下す", category: "physical",
    weights: [{ axis: "yang_deficiency", weight: 2 }] },
  { id: "Q39", text: "性欲・精力の低下を感じる", category: "physical",
    weights: [{ axis: "yang_deficiency", weight: 2 }] },

  // 痰湿
  { id: "Q40", text: "体が重だるく、頭が重い感じがする", category: "physical",
    weights: [{ axis: "phlegm_dampness", weight: 2 }] },
  { id: "Q41", text: "むくみやすい（特に下半身・朝の顔）", category: "physical",
    weights: [{ axis: "phlegm_dampness", weight: 2 }, { axis: "spleen", weight: 1 }] },
  { id: "Q42", text: "痰が絡む・喉に粘った感覚が残る", category: "physical",
    weights: [{ axis: "phlegm_dampness", weight: 2 }] },
  { id: "Q43", text: "体重が増えやすく、痩せにくい", category: "appearance",
    weights: [{ axis: "phlegm_dampness", weight: 2 }] },

  // 湿熱
  { id: "Q44", text: "顔や頭が脂っぽい・ニキビや吹き出物が出やすい", category: "appearance",
    weights: [{ axis: "damp_heat", weight: 2 }] },
  { id: "Q45", text: "口臭が気になる、または口の中が苦い・粘る", category: "physical",
    weights: [{ axis: "damp_heat", weight: 2 }] },
  { id: "Q46", text: "便がべたついて出にくい、または尿が濃く臭う", category: "physical",
    weights: [{ axis: "damp_heat", weight: 2 }] },

  // === クロス（複数軸） ===
  { id: "Q47", text: "冷えがあり、同時に強い疲労感を感じる", category: "physical",
    weights: [{ axis: "yang_deficiency", weight: 2 }, { axis: "qi_deficiency", weight: 1 }] },
  { id: "Q48", text: "ストレスで月経不順や肌荒れが起きやすい（女性）／ストレスで頭痛が増える（男性）", category: "lifestyle",
    weights: [{ axis: "qi_stagnation", weight: 2 }, { axis: "liver", weight: 1 }, { axis: "blood_deficiency", weight: 1 }] },
  { id: "Q49", text: "夜更かしが多く、肌や喉が乾燥しやすい", category: "lifestyle",
    weights: [{ axis: "yin_deficiency", weight: 2 }, { axis: "lung", weight: 1 }] },
  { id: "Q50", text: "甘いもの・脂っこいものをよく食べ、体が重く感じる", category: "lifestyle",
    weights: [{ axis: "phlegm_dampness", weight: 2 }, { axis: "spleen", weight: 1 }, { axis: "damp_heat", weight: 1 }] },
];
