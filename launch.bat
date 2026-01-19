@echo off
title Open Account Aggregator Launcher

echo ========================================
echo Open Account Aggregator Application Launcher
echo ========================================

:: Check if Node.js is installed
echo Checking for Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js not found!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js found

:: Check if npm is installed
echo Checking for npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: npm not found!
    pause
    exit /b 1
)
echo ✓ npm found

:: Create .env.local if it doesn't exist
if not exist ".env.local" (
    echo Creating .env.local file...
    echo # Open Account Aggregator Environment Variables > .env.local
    echo # Add your Gemini API key here if needed >> .env.local
    echo GEMINI_API_KEY=your_api_key_here >> .env.local
    echo ✓ Created .env.local file
)

:: Install dependencies
echo Installing dependencies...
npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install dependencies!
    pause
    exit /b 1
)
echo ✓ Dependencies installed

:: Start the development server
echo Starting development server...
start "Open Account Aggregator Server" cmd /k "npm run dev"

:: Wait for server to start
timeout /t 5 /nobreak >nul

:: Open in Chrome
echo Opening application in Chrome...
start chrome http://localhost:3000

echo ========================================
echo Application is running!
echo Server URL: http://localhost:3000
echo Close this window to stop the launcher
echo ========================================

pause