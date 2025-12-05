# データベース設計書

## 1. 概要

本ドキュメントは、「ここっと（Kokotto）」アプリケーションで使用するデータベースの構造を定義します。PostgreSQL（Supabase）を使用し、リレーショナルデータベースとして設計されています。

## 2. ER図

```mermaid
erDiagram
    users ||--o{ posts : creates
    users ||--o{ reactions : sends
    users ||--o{ comments : writes
    users ||--o{ community_members : joins
    posts ||--o{ reactions : receives
    posts ||--o{ comments : has
    posts ||--o{ post_tags : has
    posts ||--o{ post_images : has
    communities ||--o{ community_members : has
    communities ||--o{ posts : contains
    tags ||--o{ post_tags : used_in
    reactions ||--o{ reaction_comments : has

    users {
        uuid id PK
        string clerk_id UK
        string display_name
        text bio
        boolean is_anonymous
        timestamp created_at
        timestamp updated_at
    }

    posts {
        uuid id PK
        uuid user_id FK
        uuid community_id FK
        text content
        string background_color
        boolean is_public
        timestamp created_at
        timestamp updated_at
    }

    post_images {
        uuid id PK
        uuid post_id FK
        string image_url
        integer display_order
        timestamp created_at
    }

    tags {
        uuid id PK
        string name UK
        string category
        timestamp created_at
    }

    post_tags {
        uuid id PK
        uuid post_id FK
        uuid tag_id FK
        timestamp created_at
    }

    reactions {
        uuid id PK
        uuid post_id FK
        uuid user_id FK
        string reaction_type
        string custom_text
        timestamp created_at
    }

    reaction_comments {
        uuid id PK
        uuid reaction_id FK
        text content
        timestamp created_at
    }

    comments {
        uuid id PK
        uuid post_id FK
        uuid user_id FK
        text content
        timestamp created_at
        timestamp updated_at
    }

    communities {
        uuid id PK
        string name
        text description
        string theme
        json hints
        timestamp created_at
        timestamp updated_at
    }

    community_members {
        uuid id PK
        uuid community_id FK
        uuid user_id FK
        timestamp joined_at
    }

    notifications {
        uuid id PK
        uuid user_id FK
        string type
        uuid related_id
        boolean is_read
        timestamp created_at
    }
```

## 3. テーブル定義

### 3.1 users（ユーザー）

ユーザー情報を管理するテーブルです。

| カラム名 | データ型 | 制約 | 説明 |
| -------- | -------- | ---- | ---- |
| id | UUID | PRIMARY KEY | ユーザーID |
| clerk_id | VARCHAR(255) | UNIQUE, NOT NULL | ClerkのユーザーID |
| display_name | VARCHAR(100) | NOT NULL | 表示名 |
| bio | TEXT | | 自己紹介 |
| is_anonymous | BOOLEAN | DEFAULT false | 匿名設定 |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 作成日時 |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 更新日時 |

**インデックス**:
- `idx_users_clerk_id` on `clerk_id` (UNIQUE)

**リレーションシップ**:
- `users.id` → `posts.user_id` (1対多)
- `users.id` → `reactions.user_id` (1対多)
- `users.id` → `comments.user_id` (1対多)
- `users.id` → `community_members.user_id` (1対多)
- `users.id` → `notifications.user_id` (1対多)

### 3.2 posts（投稿）

投稿情報を管理するテーブルです。

| カラム名 | データ型 | 制約 | 説明 |
| -------- | -------- | ---- | ---- |
| id | UUID | PRIMARY KEY | 投稿ID |
| user_id | UUID | FOREIGN KEY (users.id), NOT NULL | 投稿者ID |
| community_id | UUID | FOREIGN KEY (communities.id) | コミュニティID（任意） |
| content | TEXT | NOT NULL | 投稿内容（最大5,000文字） |
| background_color | VARCHAR(50) | DEFAULT 'gray' | 背景色（Pastel Sky, Pastel Pink等） |
| is_public | BOOLEAN | DEFAULT true | 公開設定 |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 作成日時 |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 更新日時 |

**インデックス**:
- `idx_posts_user_id` on `user_id`
- `idx_posts_community_id` on `community_id`
- `idx_posts_created_at` on `created_at` (DESC)

**リレーションシップ**:
- `posts.user_id` → `users.id` (多対1)
- `posts.community_id` → `communities.id` (多対1)
- `posts.id` → `reactions.post_id` (1対多)
- `posts.id` → `comments.post_id` (1対多)
- `posts.id` → `post_tags.post_id` (1対多)
- `posts.id` → `post_images.post_id` (1対多)

### 3.3 post_images（投稿画像）

投稿に添付される画像情報を管理するテーブルです。

| カラム名 | データ型 | 制約 | 説明 |
| -------- | -------- | ---- | ---- |
| id | UUID | PRIMARY KEY | 画像ID |
| post_id | UUID | FOREIGN KEY (posts.id), NOT NULL | 投稿ID |
| image_url | VARCHAR(500) | NOT NULL | 画像URL（Supabase Storage） |
| display_order | INTEGER | DEFAULT 0 | 表示順序 |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 作成日時 |

**インデックス**:
- `idx_post_images_post_id` on `post_id`

**リレーションシップ**:
- `post_images.post_id` → `posts.id` (多対1)

### 3.4 tags（タグ）

感情タグのマスターデータを管理するテーブルです。

| カラム名 | データ型 | 制約 | 説明 |
| -------- | -------- | ---- | ---- |
| id | UUID | PRIMARY KEY | タグID |
| name | VARCHAR(100) | UNIQUE, NOT NULL | タグ名（例: #緊張、#一歩前進） |
| category | VARCHAR(50) | | カテゴリ（受験、仕事、フリーランス等） |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 作成日時 |

**インデックス**:
- `idx_tags_name` on `name` (UNIQUE)
- `idx_tags_category` on `category`

**リレーションシップ**:
- `tags.id` → `post_tags.tag_id` (1対多)

### 3.5 post_tags（投稿タグ）

投稿とタグの関連を管理するテーブルです（多対多の関係）。

| カラム名 | データ型 | 制約 | 説明 |
| -------- | -------- | ---- | ---- |
| id | UUID | PRIMARY KEY | 関連ID |
| post_id | UUID | FOREIGN KEY (posts.id), NOT NULL | 投稿ID |
| tag_id | UUID | FOREIGN KEY (tags.id), NOT NULL | タグID |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 作成日時 |

**インデックス**:
- `idx_post_tags_post_id` on `post_id`
- `idx_post_tags_tag_id` on `tag_id`
- `idx_post_tags_unique` on `(post_id, tag_id)` (UNIQUE)

**リレーションシップ**:
- `post_tags.post_id` → `posts.id` (多対1)
- `post_tags.tag_id` → `tags.id` (多対1)

### 3.6 reactions（リアクション）

投稿に対するリアクション情報を管理するテーブルです。

| カラム名 | データ型 | 制約 | 説明 |
| -------- | -------- | ---- | ---- |
| id | UUID | PRIMARY KEY | リアクションID |
| post_id | UUID | FOREIGN KEY (posts.id), NOT NULL | 投稿ID |
| user_id | UUID | FOREIGN KEY (users.id), NOT NULL | 送信者ID |
| reaction_type | VARCHAR(50) | NOT NULL | リアクションタイプ（standard/custom） |
| custom_text | VARCHAR(20) | | カスタムリアクションのテキスト（最大20文字） |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 作成日時 |

**インデックス**:
- `idx_reactions_post_id` on `post_id`
- `idx_reactions_user_id` on `user_id`
- `idx_reactions_unique` on `(post_id, user_id)` (UNIQUE)

**リレーションシップ**:
- `reactions.post_id` → `posts.id` (多対1)
- `reactions.user_id` → `users.id` (多対1)
- `reactions.id` → `reaction_comments.reaction_id` (1対多)

### 3.7 reaction_comments（リアクションコメント）

リアクションに添付されるコメント情報を管理するテーブルです。

| カラム名 | データ型 | 制約 | 説明 |
| -------- | -------- | ---- | ---- |
| id | UUID | PRIMARY KEY | コメントID |
| reaction_id | UUID | FOREIGN KEY (reactions.id), NOT NULL | リアクションID |
| content | TEXT | NOT NULL | コメント内容（最大200文字） |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 作成日時 |

**インデックス**:
- `idx_reaction_comments_reaction_id` on `reaction_id`

**リレーションシップ**:
- `reaction_comments.reaction_id` → `reactions.id` (多対1)

### 3.8 comments（コメント）

投稿に対するコメント情報を管理するテーブルです。

| カラム名 | データ型 | 制約 | 説明 |
| -------- | -------- | ---- | ---- |
| id | UUID | PRIMARY KEY | コメントID |
| post_id | UUID | FOREIGN KEY (posts.id), NOT NULL | 投稿ID |
| user_id | UUID | FOREIGN KEY (users.id), NOT NULL | コメント投稿者ID |
| content | TEXT | NOT NULL | コメント内容 |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 作成日時 |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 更新日時 |

**インデックス**:
- `idx_comments_post_id` on `post_id`
- `idx_comments_user_id` on `user_id`
- `idx_comments_created_at` on `created_at` (DESC)

**リレーションシップ**:
- `comments.post_id` → `posts.id` (多対1)
- `comments.user_id` → `users.id` (多対1)

### 3.9 communities（コミュニティ）

コミュニティ情報を管理するテーブルです。

| カラム名 | データ型 | 制約 | 説明 |
| -------- | -------- | ---- | ---- |
| id | UUID | PRIMARY KEY | コミュニティID |
| name | VARCHAR(100) | UNIQUE, NOT NULL | コミュニティ名 |
| description | TEXT | | 説明 |
| theme | VARCHAR(50) | | テーマ（受験、仕事、フリーランス等） |
| hints | JSONB | | コミュニティ独自のヒント（推奨タグ、話題例、注意事項） |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 作成日時 |
| updated_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 更新日時 |

**インデックス**:
- `idx_communities_name` on `name` (UNIQUE)
- `idx_communities_theme` on `theme`

**リレーションシップ**:
- `communities.id` → `posts.community_id` (1対多)
- `communities.id` → `community_members.community_id` (1対多)

**hints JSONB構造例**:
```json
{
  "recommended_tags": ["#模試おつかれ", "#過去問チャレンジ"],
  "topic_examples": ["模試の結果", "勉強の進捗"],
  "notes": ["否定語を使わない", "アドバイスより寄り添いを優先"]
}
```

### 3.10 community_members（コミュニティメンバー）

コミュニティとユーザーの関連を管理するテーブルです（多対多の関係）。

| カラム名 | データ型 | 制約 | 説明 |
| -------- | -------- | ---- | ---- |
| id | UUID | PRIMARY KEY | 関連ID |
| community_id | UUID | FOREIGN KEY (communities.id), NOT NULL | コミュニティID |
| user_id | UUID | FOREIGN KEY (users.id), NOT NULL | ユーザーID |
| joined_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 参加日時 |

**インデックス**:
- `idx_community_members_community_id` on `community_id`
- `idx_community_members_user_id` on `user_id`
- `idx_community_members_unique` on `(community_id, user_id)` (UNIQUE)

**リレーションシップ**:
- `community_members.community_id` → `communities.id` (多対1)
- `community_members.user_id` → `users.id` (多対1)

### 3.11 notifications（通知）

ユーザーへの通知情報を管理するテーブルです。

| カラム名 | データ型 | 制約 | 説明 |
| -------- | -------- | ---- | ---- |
| id | UUID | PRIMARY KEY | 通知ID |
| user_id | UUID | FOREIGN KEY (users.id), NOT NULL | ユーザーID |
| type | VARCHAR(50) | NOT NULL | 通知タイプ（reaction, comment, community等） |
| related_id | UUID | | 関連ID（投稿ID、リアクションID等） |
| is_read | BOOLEAN | DEFAULT false | 既読フラグ |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 作成日時 |

**インデックス**:
- `idx_notifications_user_id` on `user_id`
- `idx_notifications_is_read` on `is_read`
- `idx_notifications_created_at` on `created_at` (DESC)

**リレーションシップ**:
- `notifications.user_id` → `users.id` (多対1)

## 4. Row Level Security (RLS) ポリシー

SupabaseのRow Level Security（RLS）を使用して、データアクセスを制御します。

### 4.1 usersテーブル

- **SELECT**: すべてのユーザーが閲覧可能（匿名設定の場合は制限）
- **INSERT**: 認証済みユーザーのみ
- **UPDATE**: 自分のレコードのみ
- **DELETE**: 自分のレコードのみ

### 4.2 postsテーブル

- **SELECT**: 公開設定がtrue、または自分の投稿、または参加コミュニティの投稿
- **INSERT**: 認証済みユーザーのみ
- **UPDATE**: 自分の投稿のみ
- **DELETE**: 自分の投稿のみ

### 4.3 reactionsテーブル

- **SELECT**: すべてのユーザーが閲覧可能
- **INSERT**: 認証済みユーザーのみ
- **UPDATE**: 自分のリアクションのみ
- **DELETE**: 自分のリアクションのみ

### 4.4 communitiesテーブル

- **SELECT**: すべてのユーザーが閲覧可能
- **INSERT**: 管理者のみ
- **UPDATE**: 管理者のみ
- **DELETE**: 管理者のみ

## 5. データベースマイグレーション

### 5.1 マイグレーション管理

- Supabaseのマイグレーションツールを使用
- バージョン管理はGitで管理
- マイグレーションファイルは `supabase/migrations/` に配置

### 5.2 初期データ

以下のマスターデータを初期投入します：

- **tags**: 感情タグのマスターデータ（#緊張、#一歩前進、#模試おつかれ等）
- **communities**: 初期コミュニティ（受験前夜ノート等）

## 6. パフォーマンス最適化

### 6.1 インデックス戦略

- 頻繁に検索されるカラムにインデックスを設定
- 複合インデックスでクエリを最適化
- 一意性制約にインデックスを設定

### 6.2 クエリ最適化

- JOINクエリの最適化
- ページネーションの実装
- 不要なデータ取得の削減

## 7. バックアップ・復旧

### 7.1 バックアップ方針

- 日次バックアップ（Supabase自動バックアップ）
- バックアップの保持期間: 30日間

### 7.2 復旧手順

- 重大な障害発生時、24時間以内に復旧
- ポイントインタイムリカバリ（PITR）の活用

---

## 参考資料

- Supabase Documentation: https://supabase.com/docs
- PostgreSQL Documentation: https://www.postgresql.org/docs/
- Row Level Security: https://supabase.com/docs/guides/auth/row-level-security






