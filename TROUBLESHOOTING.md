# トラブルシューティングガイド

## `http://localhost:3000` が開かない場合

### ステップ1: 依存関係のインストール確認

まず、依存関係が正しくインストールされているか確認してください。

```bash
npm install
```

**エラーが出る場合:**
- Node.jsがインストールされているか確認: `node --version`（v18以上が必要）
- npmがインストールされているか確認: `npm --version`

### ステップ2: 開発サーバーの起動確認

ターミナルで以下のコマンドを実行してください：

```bash
npm run dev
```

**正常に起動した場合、以下のようなメッセージが表示されます：**

```
  ▲ Next.js 15.x.x
  - Local:        http://localhost:3000
  - Ready in X.Xs
```

### ステップ3: ポート3000が使用されている場合

ポート3000が既に使用されている場合、別のポートで起動できます：

```bash
# ポート3001で起動
npx next dev -p 3001
```

または、環境変数で指定：

```bash
PORT=3001 npm run dev
```

その後、`http://localhost:3001` にアクセスしてください。

### ステップ4: ビルドエラーの確認

ターミナルにエラーメッセージが表示されている場合、その内容を確認してください。

**よくあるエラーと対処法:**

#### エラー: "Cannot find module 'next'"
```bash
# 解決策: 依存関係を再インストール
rm -rf node_modules package-lock.json
npm install
```

#### エラー: "Module not found: Can't resolve '@/...'"
- `tsconfig.json`の`paths`設定を確認
- ファイルパスが正しいか確認

#### エラー: TypeScriptエラー
- `tsconfig.json`が正しく設定されているか確認
- 型定義ファイルが不足している場合は、`npm install --save-dev @types/node @types/react @types/react-dom`

### ステップ5: ブラウザの確認

1. **別のブラウザで試す**
   - Chrome、Firefox、Edgeなどで試してください

2. **キャッシュをクリア**
   - ブラウザのキャッシュをクリアしてから再度アクセス

3. **シークレットモードで試す**
   - ブラウザのシークレット/プライベートモードで試してください

### ステップ6: ファイアウォール/セキュリティソフトの確認

- Windowsファイアウォールがlocalhostへのアクセスをブロックしていないか確認
- セキュリティソフトがブロックしていないか確認

### ステップ7: 手動でビルドを試す

開発サーバーが起動しない場合、ビルドを試してください：

```bash
npm run build
```

ビルドが成功したら：

```bash
npm start
```

### ステップ8: ログの確認

ターミナルに表示されるエラーメッセージを確認し、以下の情報を含めて報告してください：

1. エラーメッセージの全文
2. Node.jsのバージョン（`node --version`）
3. npmのバージョン（`npm --version`）
4. 実行したコマンド

## よくある問題と解決策

### 問題1: "EADDRINUSE: address already in use :::3000"

**原因:** ポート3000が既に使用されている

**解決策:**
```bash
# Windowsの場合
netstat -ano | findstr :3000
# 表示されたPIDを確認し、タスクマネージャーで終了

# または別のポートで起動
npx next dev -p 3001
```

### 問題2: "Error: Cannot find module 'react'"

**原因:** 依存関係がインストールされていない

**解決策:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### 問題3: Tailwind CSSが適用されない

**原因:** Tailwind CSSの設定が正しくない

**解決策:**
- `tailwind.config.ts`が正しく設定されているか確認
- `postcss.config.js`が存在するか確認
- `app/globals.css`に`@tailwind`ディレクティブが含まれているか確認

### 問題4: TypeScriptエラーが大量に出る

**原因:** 型定義が不足している、または設定が正しくない

**解決策:**
```bash
# 型定義をインストール
npm install --save-dev @types/node @types/react @types/react-dom

# tsconfig.jsonを確認
```

## それでも解決しない場合

以下の情報を含めて、AIに質問してください：

1. **実行したコマンド**
2. **エラーメッセージの全文**（ターミナルに表示されたもの）
3. **Node.jsとnpmのバージョン**
4. **OSの種類**（Windows/Mac/Linux）

例：
```
npm run devを実行したところ、以下のエラーが出ました：

[エラーメッセージを貼り付け]

Node.js: v20.x.x
npm: v10.x.x
OS: Windows 11
```






