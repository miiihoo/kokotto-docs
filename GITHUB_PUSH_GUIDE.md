# GitHubへのプッシュ手順

## 現在の状況

開発サーバー（`npm run dev`）がバックグラウンドで実行中のため、現在のターミナルに入力できません。

## 解決方法

### 方法1: 新しいターミナルタブを開く（推奨）

1. Cursorのターミナルで、**新しいタブ**を開く
   - ターミナルパネルの上部にある「+」ボタンをクリック
   - または、`Ctrl + Shift + ``（バッククォート）`で新しいターミナルを開く

2. 新しいターミナルで以下を実行：

```bash
cd c:\Users\miho1\Downloads\docs
git status
```

### 方法2: GitHub Desktopを使用（最も簡単）

1. GitHub Desktopを開く
2. 「File」→「Add Local Repository」をクリック
3. フォルダを選択：`c:\Users\miho1\Downloads\docs`
4. 「Publish repository」をクリック
5. リポジトリ名を入力（例: `kokotto`）
6. 「Publish repository」をクリック

### 方法3: 開発サーバーを停止してから実行

1. 現在のターミナルで `Ctrl + C` を押して開発サーバーを停止
2. その後、Gitコマンドを実行

## Gitコマンドの実行手順

新しいターミナルで以下を実行：

```bash
# プロジェクトディレクトリに移動
cd c:\Users\miho1\Downloads\docs

# Gitリポジトリの初期化（まだの場合）
git init

# .gitignoreファイルを確認（既に作成済み）
# node_modulesなどが除外されていることを確認

# すべてのファイルを追加
git add .

# コミット
git commit -m "Initial commit: ここっと（Kokotto）プロジェクト - フロントエンド実装完了"

# GitHubリポジトリを作成（GitHubのウェブサイトで）
# その後、リモートリポジトリを追加
git remote add origin https://github.com/[あなたのユーザー名]/[リポジトリ名].git

# プッシュ
git push -u origin main
```

## GitHubリポジトリの作成方法

1. ブラウザで https://github.com にアクセス
2. ログイン
3. 右上の「+」ボタン → 「New repository」をクリック
4. リポジトリ名を入力（例: `kokotto`）
5. 「Create repository」をクリック
6. 表示されたURLをコピー（例: `https://github.com/username/kokotto.git`）

## 注意事項

- `.gitignore`ファイルが既に作成されているので、`node_modules`などは自動的に除外されます
- 初回プッシュ時は、GitHubの認証情報の入力が求められる場合があります




