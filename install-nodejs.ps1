# Node.js自動インストールスクリプト
# このスクリプトを実行するには、PowerShellを管理者として実行する必要があります

Write-Host "Node.js インストールスクリプト" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green

# 管理者権限の確認
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    Write-Host "警告: このスクリプトは管理者権限で実行する必要があります。" -ForegroundColor Yellow
    Write-Host "PowerShellを右クリックして「管理者として実行」を選択してください。" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "続行しますか？ (Y/N)" -ForegroundColor Yellow
    $response = Read-Host
    if ($response -ne "Y" -and $response -ne "y") {
        Write-Host "インストールをキャンセルしました。" -ForegroundColor Red
        exit
    }
}

# Node.jsの最新LTS版のダウンロードURL
$nodejsUrl = "https://nodejs.org/dist/v20.11.0/node-v20.11.0-x64.msi"
$installerPath = "$env:TEMP\nodejs-installer.msi"

Write-Host "Node.js LTS版をダウンロード中..." -ForegroundColor Cyan
try {
    Invoke-WebRequest -Uri $nodejsUrl -OutFile $installerPath -UseBasicParsing
    Write-Host "ダウンロード完了: $installerPath" -ForegroundColor Green
} catch {
    Write-Host "ダウンロードに失敗しました: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "手動インストール手順:" -ForegroundColor Yellow
    Write-Host "1. ブラウザで https://nodejs.org/ を開く" -ForegroundColor Yellow
    Write-Host "2. LTS版（推奨版）をダウンロード" -ForegroundColor Yellow
    Write-Host "3. ダウンロードしたファイルを実行してインストール" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "Node.jsをインストール中..." -ForegroundColor Cyan
Write-Host "インストーラーが起動します。ウィザードに従ってインストールを完了してください。" -ForegroundColor Yellow
Write-Host "重要: 「Add to PATH」オプションにチェックを入れてください！" -ForegroundColor Yellow
Write-Host ""

# インストーラーを実行
Start-Process -FilePath "msiexec.exe" -ArgumentList "/i `"$installerPath`" /quiet /norestart" -Wait

Write-Host ""
Write-Host "インストールが完了しました。" -ForegroundColor Green
Write-Host ""
Write-Host "次のステップ:" -ForegroundColor Cyan
Write-Host "1. コンピューターを再起動してください" -ForegroundColor Yellow
Write-Host "2. 再起動後、新しいターミナルを開いて以下を実行:" -ForegroundColor Yellow
Write-Host "   node --version" -ForegroundColor White
Write-Host "   npm --version" -ForegroundColor White
Write-Host "3. バージョンが表示されれば成功です" -ForegroundColor Yellow
Write-Host "4. その後、プロジェクトディレクトリで以下を実行:" -ForegroundColor Yellow
Write-Host "   cd c:\Users\miho1\Downloads\docs" -ForegroundColor White
Write-Host "   npm install" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor White






