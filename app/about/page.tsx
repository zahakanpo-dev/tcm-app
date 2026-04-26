import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="space-y-5 text-ink">
      <h1 className="text-2xl font-bold">このアプリについて</h1>

      <section className="rounded-2xl border border-sand-400 bg-paper p-5 shadow-sm space-y-3 text-sm leading-relaxed">
        <p>
          中医学の <strong>五臓（肝・心・脾・肺・腎）</strong> と
          <strong>気血津液（気虚・気滞・血虚・血瘀・陰虚・陽虚・痰湿・湿熱）</strong>
          をハイブリッドした 13 軸で、簡易にセルフチェックができるアプリです。
        </p>
        <p>
          50 問のリッカート尺度の回答からスコアリングし、主体質・副体質・弱っている五臓を表示。
          季節と体質に合わせた具体レシピと生活養生メッセージは、Claude API を用いて生成されます
          （API 接続不可の場合は、体質ごとの一般的なフォールバック提案を表示します）。
        </p>
        <div className="flex justify-center pt-2">
          <Image
            src="/illust/sub_reading.png"
            alt=""
            width={220}
            height={220}
            className="w-44 h-auto"
          />
        </div>
      </section>

      <section className="rounded-2xl border border-sand-400 bg-paper p-5 shadow-sm">
        <h2 className="font-semibold text-ink mb-3">五臓 — 五行の世界観</h2>
        <div className="grid sm:grid-cols-[1fr_auto] gap-4 items-center text-sm leading-relaxed">
          <p>
            肝・心・脾・肺・腎の五臓は単独ではなく、五行（木火土金水）として互いに影響し合います。
            ある臓の働きが過剰／不足になると、関連する他の臓にも波及します。本アプリでは、五臓のバランスを
            <strong>「弱っている五臓」</strong>として表示します。
          </p>
          <Image
            src="/illust/concept_organs.png"
            alt="五臓の図"
            width={200}
            height={200}
            className="w-44 h-auto justify-self-center"
          />
        </div>
      </section>

      <section className="rounded-2xl border border-sand-400 bg-paper p-5 shadow-sm">
        <h2 className="font-semibold text-ink mb-3">気・血・水（津液）— 体を支える 3 つの要素</h2>
        <div className="grid sm:grid-cols-[1fr_auto] gap-4 items-center text-sm leading-relaxed">
          <p>
            『気』はエネルギー、『血』は栄養と潤い、『水（津液）』は体液全般を指し、
            この 3 つが滞りなく巡っている状態が健やかさの基本。
            どれかが不足したり停滞すると、体質傾向として現れます。
          </p>
          <Image
            src="/illust/concept_qbf.png"
            alt="気血水の図"
            width={200}
            height={200}
            className="w-44 h-auto justify-self-center"
          />
        </div>
      </section>

      <section className="rounded-2xl border border-warn bg-warn-soft p-5 text-sm text-warn-text leading-relaxed">
        <h2 className="font-semibold mb-2">免責事項</h2>
        <p>
          本サービスで提供する情報は、健康増進・自己管理を目的とした
          <strong>一般的なセルフケアの参考</strong>であり、医学的な診断・治療・処方ではありません。
          症状が続く場合や治療中の方、妊娠中・授乳中の方は、必ず医師・薬剤師・鍼灸師にご相談のうえで
          ご活用ください。漢方処方は古典処方名のみを参考として記載しており、用法用量は記載していません。
        </p>
      </section>

      <section className="rounded-2xl border border-sand-400 bg-paper p-5 shadow-sm space-y-2 text-sm leading-relaxed">
        <h2 className="font-semibold mb-1">プライバシー</h2>
        <p>
          回答内容と診断結果は、あなたのブラウザの localStorage にのみ保存されます。
          サーバーには保存しません。動的なレシピ生成のために、診断結果（軸スコアと判定結果）のみ
          API ルート経由で Claude API に送信されます（個人を特定する情報は含みません）。
        </p>
      </section>
    </div>
  );
}
