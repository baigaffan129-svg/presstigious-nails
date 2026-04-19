# Presstigious Nails - Firebase Deployment Script (PowerShell)

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Presstigious Nails - Firebase Deploy" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Function to check if command exists
function Test-CommandExists {
    param($command)
    $null = Get-Command $command -ErrorAction SilentlyContinue
    return $?
}

# Check if firebase-tools is installed
if (-not (Test-CommandExists firebase)) {
    Write-Host "❌ Firebase CLI not found!" -ForegroundColor Red
    Write-Host "Installing Firebase CLI..." -ForegroundColor Yellow
    npm install -g firebase-tools
    Write-Host ""
}

# Check Firebase login
try {
    firebase projects:list | Out-Null
} catch {
    Write-Host "❌ Not logged into Firebase!" -ForegroundColor Red
    Write-Host "Logging in..." -ForegroundColor Yellow
    firebase login
    Write-Host ""
}

# Clean old build
Write-Host "🧹 Cleaning old build..." -ForegroundColor Magenta
Remove-Item -Path "./dist" -Recurse -Force -ErrorAction SilentlyContinue
Write-Host ""

# Install dependencies
Write-Host "📦 Installing dependencies..." -ForegroundColor Magenta
npm install
Write-Host ""

# Build the project
Write-Host "🔨 Building the project..." -ForegroundColor Magenta
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed!" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""

# Deploy to Firebase
Write-Host "🚀 Deploying to Firebase..." -ForegroundColor Green
firebase deploy

Write-Host ""
Write-Host "✅ Deployment complete!" -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Your site is live at:" -ForegroundColor Cyan
Write-Host "https://gen-lang-client-0268921638.web.app" -ForegroundColor Green
Write-Host ""

Read-Host "Press Enter to exit"
