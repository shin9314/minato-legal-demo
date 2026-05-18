# 行政書士法人みなと綜合法務事務所 デモサイト

このプロジェクトは、ポートフォリオ用に制作した架空の行政書士法人Webサイトです。
実在の団体・事務所とは関係ありません。

## 使用技術

- Next.js
- TypeScript
- Tailwind CSS

## ローカル起動

```bash
npm install
npm run dev
```

ブラウザで以下を開く。

```text
http://localhost:3000
```

## 本番ビルド確認

```bash
npm run build
npm run start
```

## 公開方法

GitHubリポジトリをVercelに接続して公開する想定です。

Vercel側では通常、以下の設定で公開できます。

- Framework Preset: Next.js
- Build Command: npm run build
- Output Directory: 自動判定
- Install Command: npm install

## 注意事項

本サイトはポートフォリオ用の架空制作物です。
問い合わせフォームはデモ表示のみで、実際の送信は行われません。
