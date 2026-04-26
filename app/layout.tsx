import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "漢方の視点で見る体質タイプ診断 — 中医養生",
  description: "五臓 × 気血津液のハイブリッド 13 軸で体質タイプを判定し、季節に合わせた食養生・生活養生・ツボ・参考漢方を提案します。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <header className="border-b border-sand-400 bg-paper/80 backdrop-blur">
          <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="font-semibold text-ink hover:text-clay">
              中医養生
            </Link>
            <nav className="flex gap-4 text-sm text-muted">
              <Link href="/diagnose" className="hover:text-clay">診断</Link>
              <Link href="/history" className="hover:text-clay">履歴</Link>
              <Link href="/about" className="hover:text-clay">このアプリ</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 w-full max-w-3xl mx-auto px-4 py-6">{children}</main>
        <footer className="border-t border-sand-400 bg-paper/80 mt-12">
          <div className="max-w-3xl mx-auto px-4 py-4 text-xs text-muted leading-relaxed">
            本サービスは医療行為ではなく、健康増進を目的とした一般的なセルフチェックです。
            症状が続く場合や治療中の方は、必ず医師・薬剤師・鍼灸師にご相談ください。
          </div>
        </footer>
      </body>
    </html>
  );
}
