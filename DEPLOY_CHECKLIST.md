# Vercel公開前チェックリスト

## 必須確認

- [ ] npm install が成功する
- [ ] npm run build が成功する
- [ ] npm run start で本番表示確認ができる
- [ ] TypeScriptエラーがない
- [ ] 主要ページがすべて表示される
- [ ] ヘッダーリンクが機能する
- [ ] フッターリンクが機能する
- [ ] CTAボタンのリンクが機能する
- [ ] 画像がすべて表示される
- [ ] 外部画像URLに依存していない
- [ ] フッターに架空サイト表記がある
- [ ] 問い合わせフォームが実送信されない
- [ ] 問い合わせフォームにデモ表記がある
- [ ] スマホ表示で崩れていない
- [ ] title / description が設定されている
- [ ] OGP設定がある
- [ ] README.md が整備されている

## Vercel設定

- Framework Preset: Next.js
- Build Command: npm run build
- Install Command: npm install
- Output Directory: 自動判定
