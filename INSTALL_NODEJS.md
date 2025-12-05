# Node.js インストール手順（自動/手動）

## 方法1: 自動インストールスクリプト（推奨）

### ステップ1: PowerShellを管理者として実行

1. Windowsキーを押す
2. 「PowerShell」と入力
3. 「Windows PowerShell」を右クリック
4. 「管理者として実行」を選択

### ステップ2: スクリプトを実行

PowerShellで以下を実行：

```powershell
cd c:\Users\miho1\Downloads\docs
.\install-nodejs.ps1
```

**注意**: スクリプトの実行がブロックされる場合：

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

その後、再度スクリプトを実行してください。

### ステップ3: 再起動

インストール完了後、**コンピューターを再起動**してください。

---

## 方法2: 手動インストール（確実な方法）

### ステップ1: Node.jsをダウンロード

1. ブラウザで以下を開く：
   **https://nodejs.org/**

2. **LTS版（推奨版）**をダウンロード
   - 緑色の「推奨版」ボタンをクリック
   - 例: `v20.11.0 LTS`

### ステップ2: インストール

1. ダウンロードした`.msi`ファイルを実行
2. インストールウィザードに従って進める
   - 「Next」をクリック
   - **重要**: 「Add to PATH」オプションに**必ずチェック**を入れる
3. 「Install」をクリック
4. インストール完了後、**コンピューターを再起動**

### ステップ3: インストール確認

再起動後、**新しいターミナル**（PowerShellまたはコマンドプロンプト）を開いて：

```bash
node --version
npm --version
```

両方のコマンドでバージョン番号が表示されれば成功です。

例：
```
v20.11.0
10.2.4
```

### ステップ4: プロジェクトのセットアップ

```bash
# プロジェクトディレクトリに移動
cd c:\Users\miho1\Downloads\docs

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

---

## トラブルシューティング

### 再起動後もnpmが認識されない場合

1. **環境変数を確認**
   - Windowsキー + R
   - `sysdm.cpl` と入力してEnter
   - 「詳細設定」タブ → 「環境変数」
   - 「システム環境変数」の「Path」を選択 → 「編集」
   - 以下が含まれているか確認：
     - `C:\Program Files\nodejs\`
   - 含まれていない場合は「新規」で追加

2. **すべてのターミナルを閉じて再起動**
   - すべてのPowerShell/コマンドプロンプトを閉じる
   - 新しいターミナルを開く

---

## インストール後の確認

以下のコマンドで正常に動作することを確認：

```bash
# Node.jsのバージョン
node --version

# npmのバージョン
npm --version

# プロジェクトディレクトリに移動
cd c:\Users\miho1\Downloads\docs

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

正常に起動すると、以下のようなメッセージが表示されます：

```
✓ Ready in X.Xs
○ Local: http://localhost:3000
```

その後、ブラウザで `http://localhost:3000` にアクセスしてください。






