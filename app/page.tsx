import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="text-center pt-4 pb-2">
        <Image
          src="/illust/hero_pharmacist.png"
          alt="中医学のイラスト"
          width={520}
          height={368}
          priority
          className="mx-auto w-full max-w-md h-auto"
        />
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink">
          漢方の視点で見る
          <br />
          体質タイプ診断
        </h1>
        <p className="mt-3 text-muted leading-relaxed">
          五臓（肝・心・脾・肺・腎）と気血津液の <span className="font-semibold text-clay">13 軸</span> でセルフチェック。
          <br />
          体質タイプ・食養生・生活養生・ツボ・参考漢方まで、結果は一画面で。
        </p>
      </section>

      <section className="rounded-2xl border border-sand-400 bg-paper p-6 shadow-sm">
        <h2 className="font-semibold text-ink mb-3">診断について</h2>
        <ul className="text-sm text-warm leading-relaxed space-y-1.5">
          <li>・全 50 問のリッカート 5 段階（所要 5〜10 分）</li>
          <li>・回答はあなたのブラウザ内のみに保存（サーバー送信なし）</li>
          <li>・結果に応じて、季節に合わせた具体レシピ 3 食もご提案</li>
        </ul>
      </section>

      <section className="rounded-2xl border border-warn bg-warn-soft p-5 text-sm text-warn-text leading-relaxed">
        <p className="font-semibold mb-1">ご利用前に</p>
        <p>
          本診断は中医学の概念に基づく<strong>一般的なセルフチェック</strong>であり、
          医学的な診断・治療ではありません。気になる症状がある場合や治療中の方は、
          必ず医師・薬剤師・鍼灸師にご相談のうえご利用ください。
        </p>
      </section>

      <div className="flex justify-center pt-2">
        <Link
          href="/diagnose"
          className="inline-flex items-center justify-center rounded-full bg-clay px-8 py-3 text-paper font-semibold shadow hover:bg-clay-700 transition"
        >
          診断を始める →
        </Link>
      </div>
    </div>
  );
}
