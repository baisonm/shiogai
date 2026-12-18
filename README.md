# 株式会社シオガイ精機 コーポレートサイト（Astro + Tailwind CSS + Markdown + Cloudflare）

## GitHub Codespaces での起動手順

```bash
npm install
cp .env.example .env
npm run dev
```

（ブラウザで `http://localhost:4321` が自動プレビューされます）

本番ビルド検証：

```bash
npm run build
```

## ロゴ・画像・PDFの配置先

- ロゴ画像（`public/img/`）：`logo.svg`（白背景ヘッダー用）、`logo_white.png`（暗色背景フッター用）
- 写真素材（`public/img/`）：`hero-bg.jpg`, `hero-factory.jpg` 等（※未配置でもサンプル写真へ自動フォールバックします）
- 資料ダウンロード用PDF（`public/documents/`）：`shiogai-company-catalog.pdf`, `shiogai-equipment-list.pdf`, `shiogai-solution-cases.pdf`
