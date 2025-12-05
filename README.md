# ここっと（Kokotto）

心がほっとする、そっと気持ちを置けるメモスペース

## 概要

受験生・浪人生が弱音や小さな前進を安心して共有できる、心のつぶやきSNSです。

## 技術スタック

- **Next.js 15** (App Router)
- **TypeScript 5.4+**
- **Tailwind CSS v4**
- **React 19**

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## プロジェクト構造

```
app/
├── layout.tsx          # ルートレイアウト
├── page.tsx           # ホームページ
├── globals.css        # グローバルスタイル
├── posts/
│   ├── [id]/         # 投稿詳細ページ
│   └── create/       # 投稿作成ページ
└── not-found.tsx     # 404ページ

components/
├── layout/           # レイアウトコンポーネント
│   └── Navigation.tsx
├── ui/               # UIコンポーネント
│   └── TagChip.tsx
├── Timeline.tsx      # タイムライン
├── PostCard.tsx      # 投稿カード
├── PostDetail.tsx    # 投稿詳細
├── PostForm.tsx      # 投稿フォーム
├── ReactionButton.tsx # リアクションボタン
└── ...

lib/
├── utils.ts          # ユーティリティ関数
└── mock-data.ts      # モックデータ
```

## 機能

- ✅ ホーム画面（タイムライン）
- ✅ 投稿作成画面
- ✅ 投稿詳細画面
- ✅ リアクション機能（UIのみ）
- ✅ レスポンシブデザイン

## 今後の実装予定

- 認証機能（Clerk）
- データベース接続（Supabase）
- リアルタイム更新
- コミュニティ機能

## ライセンス

MIT






