# セットアップガイド - Connection Failed エラー対処

## 問題: Connection Failed エラー

このエラーは、開発サーバーが正常に起動していない場合に発生します。

## 解決手順

### ステップ1: 依存関係の再インストール

ターミナル（PowerShellまたはコマンドプロンプト）で、プロジェクトのルートディレクトリ（`c:\Users\miho1\Downloads\docs`）に移動して、以下を実行してください：

```bash
# 既存のnode_modulesを削除
rmdir /s /q node_modules
del package-lock.json

# 依存関係を再インストール
npm install
```

### ステップ2: 開発サーバーの起動

```bash
npm run dev
```

### ステップ3: エラーメッセージの確認

ターミナルに表示されるエラーメッセージを確認してください。よくあるエラーと対処法：

#### エラー1: "Cannot find module 'next'"
**対処法:**
```bash
npm install next@latest
```

#### エラー2: "Error: Cannot find module 'react'"
**対処法:**
```bash
npm install react react-dom
```

#### エラー3: Tailwind CSS関連のエラー
**対処法:**
```bash
npm install -D tailwindcss@latest postcss@latest autoprefixer@latest
npx tailwindcss init -p
```

#### エラー4: ポート3000が使用中
**対処法:**
別のポートで起動：
```bash
npx next dev -p 3001
```
その後、`http://localhost:3001` にアクセス

### ステップ4: 正常に起動した場合

ターミナルに以下のようなメッセージが表示されます：

```
✓ Ready in X.Xs
○ Local: http://localhost:3000
```

この場合、ブラウザで `http://localhost:3000` にアクセスしてください。

## それでも解決しない場合

以下の情報を含めて、AIに質問してください：

1. **実行したコマンド**
2. **ターミナルに表示されたエラーメッセージの全文**
3. **Node.jsのバージョン**（`node --version`で確認）
4. **npmのバージョン**（`npm --version`で確認）

## 手動での確認方法

1. **Node.jsがインストールされているか確認:**
   ```bash
   node --version
   ```
   v18以上が表示されればOK

2. **npmがインストールされているか確認:**
   ```bash
   npm --version
   ```

3. **プロジェクトディレクトリに移動:**
   ```bash
   cd c:\Users\miho1\Downloads\docs
   ```

4. **依存関係をインストール:**
   ```bash
   npm install
   ```

5. **開発サーバーを起動:**
   ```bash
   npm run dev
   ```






