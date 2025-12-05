# API仕様書

## 1. 概要

本ドキュメントは、「ここっと（Kokotto）」アプリケーションのフロントエンドとバックエンド間の通信仕様を定義します。RESTful APIの原則に基づいて設計されています。

## 2. 設計原則

### 2.1 RESTful API

- HTTPメソッド（GET, POST, PUT, DELETE）を適切に使用
- リソース指向のURL設計
- ステートレスな通信
- JSON形式でのデータ交換

### 2.2 エンドポイント命名規則

- リソース名は複数形を使用（例: `/api/posts`, `/api/reactions`）
- ネストされたリソースは `/api/posts/{post_id}/reactions` の形式
- 動的なパラメータは `{id}` の形式で表現

### 2.3 エラーハンドリング

- HTTPステータスコードを適切に使用
- エラーレスポンスは統一された形式で返却

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "エラーメッセージ",
    "details": {}
  }
}
```

## 3. 認証・認可

### 3.1 認証方法

- **Clerk JWT トークン**を使用
- リクエストヘッダーに `Authorization: Bearer {token}` を付与
- トークンはCookieから自動取得（Next.js API Routes）

### 3.2 認可

- Row Level Security（RLS）によるデータアクセス制御
- ユーザーは自分のデータのみ更新・削除可能
- 公開設定に応じた投稿の閲覧制御

## 4. エンドポイント一覧

### 4.1 投稿関連API

#### 4.1.1 投稿一覧取得

- **エンドポイント**: `GET /api/posts`
- **メソッド**: GET
- **認証**: 不要（公開投稿のみ）または 必要（非公開投稿を含む場合）
- **クエリパラメータ**:
  - `community_id` (optional, string): コミュニティIDでフィルタ
  - `limit` (optional, number): 取得件数（デフォルト: 20、最大: 100）
  - `offset` (optional, number): オフセット（デフォルト: 0）
  - `user_id` (optional, string): ユーザーIDでフィルタ

**リクエスト例**:
```
GET /api/posts?community_id=community-uuid&limit=20&offset=0
```

**レスポンス例**:
```json
{
  "posts": [
    {
      "id": "post-uuid",
      "user_id": "user-uuid",
      "user_display_name": "みか",
      "content": "今日は過去問2年分解いた。緊張するけど一歩前進できた",
      "background_color": "pastel_sky",
      "tags": ["#緊張", "#一歩前進"],
      "reaction_count": 3,
      "comment_count": 1,
      "is_public": true,
      "created_at": "2024-01-01T12:00:00Z",
      "updated_at": "2024-01-01T12:00:00Z"
    }
  ],
  "total": 100,
  "limit": 20,
  "offset": 0
}
```

**エラーレスポンス**:
- `400 Bad Request`: 無効なクエリパラメータ
- `500 Internal Server Error`: サーバーエラー

#### 4.1.2 投稿詳細取得

- **エンドポイント**: `GET /api/posts/{post_id}`
- **メソッド**: GET
- **認証**: 不要（公開投稿のみ）または 必要（非公開投稿の場合）

**リクエスト例**:
```
GET /api/posts/post-uuid
```

**レスポンス例**:
```json
{
  "id": "post-uuid",
  "user_id": "user-uuid",
  "user_display_name": "みか",
  "content": "今日は過去問2年分解いた。緊張するけど一歩前進できた",
  "background_color": "pastel_sky",
  "tags": [
    {
      "id": "tag-uuid-1",
      "name": "#緊張"
    },
    {
      "id": "tag-uuid-2",
      "name": "#一歩前進"
    }
  ],
  "images": [
    {
      "id": "image-uuid",
      "url": "https://storage.supabase.co/...",
      "display_order": 0
    }
  ],
  "reaction_count": 3,
  "comment_count": 1,
  "is_public": true,
  "created_at": "2024-01-01T12:00:00Z",
  "updated_at": "2024-01-01T12:00:00Z"
}
```

**エラーレスポンス**:
- `404 Not Found`: 投稿が見つからない
- `403 Forbidden`: 非公開投稿で閲覧権限がない

#### 4.1.3 投稿作成

- **エンドポイント**: `POST /api/posts`
- **メソッド**: POST
- **認証**: 必要

**リクエストボディ**:
```json
{
  "content": "今日は過去問2年分解いた。緊張するけど一歩前進できた",
  "background_color": "pastel_sky",
  "tag_ids": ["tag-uuid-1", "tag-uuid-2"],
  "is_public": true,
  "image_urls": ["https://storage.supabase.co/..."]
}
```

**バリデーション**:
- `content`: 必須、1文字以上5,000文字以内
- `background_color`: 必須、有効な色名（pastel_sky, pastel_pink, pastel_lemon, pastel_lavender, pastel_mint, gray）
- `tag_ids`: 任意、配列形式、最大10個
- `is_public`: 必須、boolean
- `image_urls`: 任意、配列形式、最大5個

**レスポンス例**:
```json
{
  "id": "post-uuid",
  "user_id": "user-uuid",
  "content": "今日は過去問2年分解いた。緊張するけど一歩前進できた",
  "background_color": "pastel_sky",
  "is_public": true,
  "created_at": "2024-01-01T12:00:00Z"
}
```

**エラーレスポンス**:
- `400 Bad Request`: バリデーションエラー
- `401 Unauthorized`: 認証が必要
- `500 Internal Server Error`: サーバーエラー

#### 4.1.4 投稿更新

- **エンドポイント**: `PUT /api/posts/{post_id}`
- **メソッド**: PUT
- **認証**: 必要（自分の投稿のみ）

**リクエストボディ**:
```json
{
  "content": "更新された投稿内容",
  "background_color": "pastel_pink",
  "tag_ids": ["tag-uuid-1"],
  "is_public": false
}
```

**レスポンス例**:
```json
{
  "id": "post-uuid",
  "user_id": "user-uuid",
  "content": "更新された投稿内容",
  "background_color": "pastel_pink",
  "is_public": false,
  "updated_at": "2024-01-01T13:00:00Z"
}
```

**エラーレスポンス**:
- `400 Bad Request`: バリデーションエラー
- `401 Unauthorized`: 認証が必要
- `403 Forbidden`: 自分の投稿ではない
- `404 Not Found`: 投稿が見つからない

#### 4.1.5 投稿削除

- **エンドポイント**: `DELETE /api/posts/{post_id}`
- **メソッド**: DELETE
- **認証**: 必要（自分の投稿のみ）

**レスポンス例**:
```json
{
  "message": "投稿が削除されました"
}
```

**エラーレスポンス**:
- `401 Unauthorized`: 認証が必要
- `403 Forbidden`: 自分の投稿ではない
- `404 Not Found`: 投稿が見つからない

### 4.2 リアクション関連API

#### 4.2.1 リアクション送信

- **エンドポイント**: `POST /api/reactions`
- **メソッド**: POST
- **認証**: 必要

**リクエストボディ**:
```json
{
  "post_id": "post-uuid",
  "reaction_type": "standard",
  "reaction_text": "わかる",
  "comment": "同じ気持ちです。一緒に深呼吸しましょう。"
}
```

**バリデーション**:
- `post_id`: 必須、有効な投稿ID
- `reaction_type`: 必須、`standard` または `custom`
- `reaction_text`: 必須、`standard`の場合は `頑張れ`, `わかる`, `できるよ` のいずれか。`custom`の場合は1文字以上20文字以内
- `comment`: 任意、最大200文字

**レスポンス例**:
```json
{
  "id": "reaction-uuid",
  "post_id": "post-uuid",
  "user_id": "user-uuid",
  "reaction_type": "standard",
  "reaction_text": "わかる",
  "comment": "同じ気持ちです。一緒に深呼吸しましょう。",
  "created_at": "2024-01-01T12:00:00Z"
}
```

**エラーレスポンス**:
- `400 Bad Request`: バリデーションエラー、既にリアクションを送信済み
- `401 Unauthorized`: 認証が必要
- `404 Not Found`: 投稿が見つからない

#### 4.2.2 リアクション一覧取得

- **エンドポイント**: `GET /api/posts/{post_id}/reactions`
- **メソッド**: GET
- **認証**: 不要

**クエリパラメータ**:
- `limit` (optional, number): 取得件数（デフォルト: 20、最大: 100）
- `offset` (optional, number): オフセット（デフォルト: 0）

**レスポンス例**:
```json
{
  "reactions": [
    {
      "id": "reaction-uuid",
      "user_id": "user-uuid",
      "user_display_name": "ゆう",
      "reaction_type": "standard",
      "reaction_text": "わかる",
      "comment": "同じ気持ちです。一緒に深呼吸しましょう。",
      "created_at": "2024-01-01T12:00:00Z"
    }
  ],
  "total": 10,
  "limit": 20,
  "offset": 0
}
```

#### 4.2.3 リアクション削除

- **エンドポイント**: `DELETE /api/reactions/{reaction_id}`
- **メソッド**: DELETE
- **認証**: 必要（自分のリアクションのみ）

**レスポンス例**:
```json
{
  "message": "リアクションが削除されました"
}
```

### 4.3 コミュニティ関連API

#### 4.3.1 コミュニティ一覧取得

- **エンドポイント**: `GET /api/communities`
- **メソッド**: GET
- **認証**: 不要

**クエリパラメータ**:
- `theme` (optional, string): テーマでフィルタ（受験、仕事、フリーランス等）
- `limit` (optional, number): 取得件数（デフォルト: 20）
- `offset` (optional, number): オフセット（デフォルト: 0）

**レスポンス例**:
```json
{
  "communities": [
    {
      "id": "community-uuid",
      "name": "受験前夜ノート",
      "description": "受験前夜に気持ちを共有するコミュニティ",
      "theme": "受験",
      "member_count": 150,
      "post_count": 500,
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 10,
  "limit": 20,
  "offset": 0
}
```

#### 4.3.2 コミュニティ詳細取得

- **エンドポイント**: `GET /api/communities/{community_id}`
- **メソッド**: GET
- **認証**: 不要

**レスポンス例**:
```json
{
  "id": "community-uuid",
  "name": "受験前夜ノート",
  "description": "受験前夜に気持ちを共有するコミュニティ",
  "theme": "受験",
  "hints": {
    "recommended_tags": ["#模試おつかれ", "#過去問チャレンジ"],
    "topic_examples": ["模試の結果", "勉強の進捗"],
    "notes": ["否定語を使わない", "アドバイスより寄り添いを優先"]
  },
  "member_count": 150,
  "post_count": 500,
  "created_at": "2024-01-01T00:00:00Z"
}
```

#### 4.3.3 コミュニティ参加

- **エンドポイント**: `POST /api/communities/{community_id}/join`
- **メソッド**: POST
- **認証**: 必要

**レスポンス例**:
```json
{
  "message": "コミュニティに参加しました",
  "joined_at": "2024-01-01T12:00:00Z"
}
```

**エラーレスポンス**:
- `400 Bad Request`: 既に参加済み
- `401 Unauthorized`: 認証が必要
- `404 Not Found`: コミュニティが見つからない

#### 4.3.4 コミュニティ退出

- **エンドポイント**: `DELETE /api/communities/{community_id}/leave`
- **メソッド**: DELETE
- **認証**: 必要

**レスポンス例**:
```json
{
  "message": "コミュニティから退出しました"
}
```

### 4.4 ユーザー関連API

#### 4.4.1 ユーザー情報取得

- **エンドポイント**: `GET /api/users/{user_id}`
- **メソッド**: GET
- **認証**: 不要（公開情報のみ）

**レスポンス例**:
```json
{
  "id": "user-uuid",
  "display_name": "みか",
  "bio": "受験生です",
  "is_anonymous": false,
  "created_at": "2024-01-01T00:00:00Z"
}
```

#### 4.4.2 ユーザー情報更新

- **エンドポイント**: `PUT /api/users/{user_id}`
- **メソッド**: PUT
- **認証**: 必要（自分の情報のみ）

**リクエストボディ**:
```json
{
  "display_name": "新しい表示名",
  "bio": "新しい自己紹介",
  "is_anonymous": false
}
```

**レスポンス例**:
```json
{
  "id": "user-uuid",
  "display_name": "新しい表示名",
  "bio": "新しい自己紹介",
  "is_anonymous": false,
  "updated_at": "2024-01-01T13:00:00Z"
}
```

### 4.5 通知関連API

#### 4.5.1 通知一覧取得

- **エンドポイント**: `GET /api/notifications`
- **メソッド**: GET
- **認証**: 必要

**クエリパラメータ**:
- `is_read` (optional, boolean): 既読/未読でフィルタ
- `limit` (optional, number): 取得件数（デフォルト: 20）
- `offset` (optional, number): オフセット（デフォルト: 0）

**レスポンス例**:
```json
{
  "notifications": [
    {
      "id": "notification-uuid",
      "type": "reaction",
      "related_id": "reaction-uuid",
      "message": "あなたの投稿にリアクションがつきました",
      "is_read": false,
      "created_at": "2024-01-01T12:00:00Z"
    }
  ],
  "total": 50,
  "unread_count": 10,
  "limit": 20,
  "offset": 0
}
```

#### 4.5.2 通知既読化

- **エンドポイント**: `PUT /api/notifications/{notification_id}/read`
- **メソッド**: PUT
- **認証**: 必要

**レスポンス例**:
```json
{
  "message": "通知を既読にしました"
}
```

## 5. データ連携要件

### 5.1 データ形式

- **リクエスト**: JSON形式
- **レスポンス**: JSON形式
- **文字エンコーディング**: UTF-8

### 5.2 リアルタイム更新

- Supabase Realtimeを使用
- WebSocket接続によるリアルタイム通信
- 投稿・リアクションの変更をリアルタイムで通知

### 5.3 再送制御

- 通信失敗時のリトライ制御
- 最大3回のリトライ
- 指数バックオフによるリトライ間隔の調整

## 6. レート制限

### 6.1 制限値

- **投稿作成**: 1分間に5回
- **リアクション送信**: 1分間に10回
- **その他のAPI**: 1分間に100回

### 6.2 レート制限エラー

```json
{
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "レート制限を超えました。しばらく待ってから再度お試しください。",
    "retry_after": 60
  }
}
```

## 7. バージョニング

### 7.1 APIバージョン

- 現在のバージョン: v1
- URLパスにバージョンを含める（将来的な拡張のため）
- 例: `/api/v1/posts`

---

## 参考資料

- RESTful API Design: https://restfulapi.net/
- HTTP Status Codes: https://developer.mozilla.org/ja/docs/Web/HTTP/Status
- JSON Schema: https://json-schema.org/






