@echo off
REM Presstigious Nails - Firebase Deployment Script

echo.
echo ========================================
echo Presstigious Nails - Firebase Deploy
echo ========================================
echo.

REM Check if firebase-tools is installed
firebase --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Firebase CLI not found!
    echo Installing Firebase CLI...
    npm install -g firebase-tools
)

REM Check if user is logged in
firebase projects:list >nul 2>&1
if errorlevel 1 (
    echo ❌ Not logged into Firebase!
    echo Logging in...
    firebase login
)

REM Clean old build
echo 🧹 Cleaning old build...
rmdir /s /q dist >nul 2>&1

REM Install dependencies
echo 📦 Installing dependencies...
npm install

REM Build the project
echo 🔨 Building the project...
npm run build
if errorlevel 1 (
    echo ❌ Build failed!
    pause
    exit /b 1
)

REM Deploy to Firebase
echo 🚀 Deploying to Firebase...
firebase deploy

echo.
echo ✅ Deployment complete!
echo.
echo 🌐 Your site is live at:
firebase hosting:channels:list

pause
