# 株式会社シオガイ精機 コーポレートサイト 更新ルール（AI向け）

このリポジトリは **Astro + Tailwind CSS + Markdown（Content Collections）** で構築されています。
GitHub Codespaces 上で Claude Code / GitHub Copilot / Cline 等を使って更新する際は、必ず以下のルールに従ってください。

## 1. コンテンツ種別ごとの更新場所
- **お知らせ（TOPICS）**：`src/content/news/YYYY-MM-DD-スラッグ.md`
  - カテゴリーは `最新情報` / `展示会情報` / `現場レポート` / `設備導入` / `自社製品` / `お知らせ` から選択する。
  - 投稿元（`source`）は `メール自動投稿` / `Instagram連携` / `サイト更新` 等を記載する。
- **困難解決メソッド（課題解決事例）**：`src/content/solutions/sol-XX.md`
- **製品・加工事例**：`src/data/products.json`（全44件＋新規追加）
- **保有設備一覧**：`src/data/equipment.json`

## 2. 文章・トーンのルール
- BtoB製造業（部品調達担当・生産技術担当）に向けた、誠実で丁寧なビジネス調（です・ます調）に整える。
- 電話番号は `075-963-6500`、本社住所は `〒613-0034 京都府久世郡久御山町佐山新開地30` を使用する。
- 採用情報は外部サイト（`https://shiogai-recruit.site/`）へリンクし、本リポジトリ内に `/recruit/` ページは作成しない。

## 3. デザイン・CSSのルール
- ブランドカラーは `tailwind.config.mjs` の `brand-primary`（`#0F2A4A`）、`brand-secondary`（`#1E4E8C`）、`brand-accent`（`#466d6d`）を使用する。
- `src/styles/global.css` のスクロール連動アニメーション（`.reveal-item` / `.reveal-image`）や見出し改行制御は削除しない。
- 画像は `public/img/` に配置し、HTML内では `/img/ファイル名` で参照する。

## 4. 公開前チェック
- 更新後は必ず `npm run build` を実行し、ビルドエラーがないことを確認してから Git Commit & Push を行う。
