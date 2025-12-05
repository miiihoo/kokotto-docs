# システムアーキテクチャ設計書

## 1. 概要

本ドキュメントは、「ここっと（Kokotto）」システムの技術構成とコンポーネント間の連携を明確にするためのアーキテクチャ設計書です。

## 2. 技術スタック

### 2.1 フロントエンド

- **Next.js (React)**
  - 選定理由: App Routerによるサーバーコンポーネント活用でパフォーマンス向上、SEO対応、Vercelとの親和性
  - バージョン: Next.js 15以上
- **TypeScript**
  - 選定理由: 型安全性によるバグ削減、開発効率向上、大規模開発への対応
  - バージョン: TypeScript 5.4+
- **Tailwind CSS**
  - 選定理由: 迅速なスタイリング、一貫性のあるデザインシステムの構築
  - バージョン: Tailwind CSS v4

### 2.2 バックエンド

- **Next.js App Router**
  - 選定理由: フロントエンドとバックエンドを統合、API Routesによる簡潔な実装、サーバーコンポーネントによる効率的なデータ取得

### 2.3 データベース

- **Supabase (PostgreSQL)**
  - 選定理由: リアルタイム機能、Row Level Securityによるセキュリティ、スケーラビリティ、開発効率、コスト効率

### 2.4 認証

- **Clerk**
  - 選定理由: 認証機能の迅速な実装、セキュリティ、SNS連携の容易さ、ユーザー管理機能

### 2.5 ホスティング

- **Vercel**
  - 選定理由: Next.jsとの親和性、自動デプロイ、CDN、スケーラビリティ、開発効率

### 2.6 その他

- **状態管理**: Zustand / Jotai（必要に応じて）
- **データフェッチング**: React Query / SWR

## 3. アーキテクチャ概要

### 3.1 レイヤー構成

- **UI層**: Next.js, React (Server Components + Client Components)
- **API層**: Next.js API Routes, Serverless Functions
- **DB層**: Supabase (PostgreSQL)
- **認証層**: Clerk
- **ストレージ層**: Supabase Storage
- **外部連携**: Clerk, Supabase Realtime

### 3.2 システム構成図

```mermaid
graph TD
    A[ユーザー] -->|HTTPS| B[Vercel Edge Network]
    B --> C[Next.js App Router]
    C --> D[Server Components]
    C --> E[Client Components]
    C --> F[API Routes]
    D --> G[Supabase PostgreSQL]
    E --> H[Clerk Auth]
    F --> G
    F --> I[Supabase Realtime]
    F --> J[Supabase Storage]
    G --> I
    K[Vercel CDN] --> B
    L[Vercel Analytics] --> B
```

### 3.3 各コンポーネントの役割

#### Vercel Edge Network
- グローバルCDNによる高速コンテンツ配信
- エッジでのリクエスト処理
- 自動スケーリング

#### Next.js App Router
- サーバーサイドレンダリング（SSR）
- 静的サイト生成（SSG）
- インクリメンタル静的再生成（ISR）
- API Routesによるバックエンド処理

#### Server Components
- サーバー側でのデータ取得
- 初期レンダリングの最適化
- データベースクエリの直接実行

#### Client Components
- インタラクティブなUI要素
- ブラウザAPIの利用
- リアルタイム更新の処理

#### Supabase PostgreSQL
- リレーショナルデータベース
- Row Level Security（RLS）によるセキュリティ
- トランザクション管理

#### Supabase Realtime
- WebSocketによるリアルタイム通信
- 投稿・リアクションのリアルタイム更新
- 接続管理

#### Supabase Storage
- 画像ファイルの保存
- アクセス制御
- CDN連携

#### Clerk Auth
- ユーザー認証・認可
- セッション管理
- SNS連携（Google, Twitter等）

## 4. コンポーネント設計

### 4.1 コンポーネント階層図

```mermaid
graph TD
    A[app/layout.tsx<br/>Server Component] --> B[app/page.tsx<br/>Server Component]
    B --> C[components/Timeline.tsx<br/>Server Component]
    C --> D[components/PostCard.tsx<br/>Client Component]
    D --> E[components/ReactionButton.tsx<br/>Client Component]
    D --> F[components/TagChip.tsx<br/>Client Component]
    B --> G[components/CreatePostButton.tsx<br/>Client Component]
    G --> H[app/posts/create/page.tsx<br/>Server Component]
    H --> I[components/PostForm.tsx<br/>Client Component]
    I --> J[components/TextArea.tsx<br/>Client Component]
    I --> K[components/TagSelector.tsx<br/>Client Component]
    I --> L[components/BackgroundColorPreview.tsx<br/>Client Component]
    B --> M[components/CommunityList.tsx<br/>Server Component]
    M --> N[components/CommunityCard.tsx<br/>Client Component]
```

### 4.2 Server ComponentsとClient Componentsの使い分け

#### Server Componentsを使用する場合
- 初期データ取得が必要なコンポーネント
- データベースクエリを直接実行するコンポーネント
- 静的なコンテンツ表示
- 例: Timeline, CommunityList

#### Client Componentsを使用する場合
- インタラクション（クリック、入力等）が必要なコンポーネント
- ブラウザAPI（localStorage等）を使用するコンポーネント
- 状態管理（useState, useEffect等）が必要なコンポーネント
- 例: PostCard, PostForm, ReactionButton

### 4.3 主要コンポーネント設計

#### 4.3.1 PostCard（投稿カード）

- **コンポーネント種別**: Client Component
- **ファイルパス**: `components/PostCard.tsx`
- **Props（型定義）**:
```typescript
interface PostCardProps {
  post: {
    id: string;
    user_id: string;
    user_display_name: string;
    content: string;
    background_color: string;
    tags: string[];
    reaction_count: number;
    created_at: string;
  };
  onReactionClick?: (postId: string) => void;
}
```
- **状態管理**: `useState`でリアクション送信状態を管理
- **Server/Clientコンポーネントの区別**: Client Component（インタラクションが必要なため）
- **責務**:
  - 投稿内容の表示
  - リアクションボタンの表示とクリック処理
  - タグの表示

#### 4.3.2 PostForm（投稿フォーム）

- **コンポーネント種別**: Client Component
- **ファイルパス**: `components/PostForm.tsx`
- **Props（型定義）**:
```typescript
interface PostFormProps {
  onSubmit: (data: {
    content: string;
    background_color: string;
    tag_ids: string[];
    is_public: boolean;
    image_urls?: string[];
  }) => Promise<void>;
  onCancel?: () => void;
}
```
- **状態管理**: `useState`でフォーム状態を管理、`useForm`（react-hook-form）でバリデーション
- **Server/Clientコンポーネントの区別**: Client Component（フォーム入力とバリデーションが必要なため）
- **責務**:
  - 投稿内容の入力
  - 感情タグの選択
  - 背景色の自動表示（感情タグに応じて）
  - 写真のアップロード
  - バリデーション

#### 4.3.3 Timeline（タイムライン）

- **コンポーネント種別**: Server Component
- **ファイルパス**: `components/Timeline.tsx`
- **Props（型定義）**:
```typescript
interface TimelineProps {
  communityId?: string;
  initialPosts: Post[];
}
```
- **状態管理**: Server Componentでデータ取得、Client Component（PostCard）でインタラクション
- **Server/Clientコンポーネントの区別**: Server Component（初期データ取得をサーバー側で行う）、Supabase Realtimeでリアルタイム更新
- **責務**:
  - 投稿一覧の取得（サーバー側）
  - PostCardコンポーネントの配置
  - リアルタイム更新の監視

## 5. データフロー

### 5.1 投稿作成フロー

1. ユーザーがPostFormで投稿内容を入力
2. Client Component（PostForm）がフォームデータをバリデーション
3. API Route（`/api/posts`）にPOSTリクエスト送信
4. API RouteがSupabaseにデータを保存
5. Supabase Realtimeが変更を通知
6. Timelineがリアルタイムで更新

### 5.2 リアクション送信フロー

1. ユーザーがPostCardのリアクションボタンをクリック
2. Client Component（ReactionButton）がAPI Route（`/api/reactions`）にPOSTリクエスト送信
3. API RouteがSupabaseにリアクションデータを保存
4. Supabase Realtimeが変更を通知
5. PostCardがリアルタイムで更新

### 5.3 認証フロー

1. ユーザーがログイン画面で認証情報を入力
2. Clerkが認証処理を実行
3. 認証成功後、JWTトークンを発行
4. トークンがCookieに保存
5. 以降のリクエストでトークンを使用して認証

## 6. セキュリティ設計

### 6.1 認証・認可

- Clerkによる認証管理
- JWTトークンによるセッション管理
- Row Level Security（RLS）によるデータアクセス制御

### 6.2 データ保護

- HTTPS通信の強制
- 個人情報の暗号化保存
- 投稿のプライバシー設定に応じたアクセス制御

### 6.3 セキュリティ対策

- CSRF対策
- XSS対策
- SQLインジェクション対策（Supabaseのパラメータ化クエリ）

## 7. パフォーマンス最適化

### 7.1 レンダリング最適化

- Server Componentsによる初期レンダリングの最適化
- 動的インポートによるコード分割
- Image最適化（next/image使用）

### 7.2 データ取得最適化

- React Query / SWRによるキャッシング
- インクリメンタル静的再生成（ISR）
- ページネーションによるデータ取得量の制限

### 7.3 CDN活用

- Vercel CDNによる静的アセットの配信
- 画像の最適化と配信

## 8. スケーラビリティ

### 8.1 水平スケーリング

- Vercelのオートスケール機能
- Supabaseの自動スケーリング

### 8.2 データベース最適化

- インデックスの適切な設定
- クエリの最適化
- 接続プールの管理

## 9. 監視・ログ

### 9.1 監視ツール

- Vercel Analytics（パフォーマンス監視）
- Sentry（エラー監視）
- Supabase Dashboard（データベース監視）

### 9.2 ログ管理

- アプリケーションログ
- エラーログ
- アクセスログ

---

## 参考資料

- Next.js Documentation: https://nextjs.org/docs
- Supabase Documentation: https://supabase.com/docs
- Clerk Documentation: https://clerk.com/docs
- Vercel Documentation: https://vercel.com/docs






