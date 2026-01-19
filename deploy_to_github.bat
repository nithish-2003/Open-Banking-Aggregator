@echo off
title GitHub Deployment - Open Account Aggregator

echo ========================================
echo Open Account Aggregator - GitHub Deployment
echo ========================================

:: Check if Git is available
echo Checking Git installation...
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Git not found! Please install Git from https://git-scm.com/
    pause
    exit /b 1
)
echo ✓ Git found

:: Check if we're in a git repository
echo Checking git repository status...
git rev-parse --is-inside-work-tree >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Not in a git repository!
    echo Please run 'git init' first
    pause
    exit /b 1
)
echo ✓ Git repository confirmed

:: Get user input
echo.
echo Please enter your GitHub information:
set /p USERNAME=GitHub Username: 
set /p REPONAME=Repository Name (e.g., open-account-aggregator): 

if "%USERNAME%"=="" (
    echo Error: Username cannot be empty!
    pause
    exit /b 1
)

if "%REPONAME%"=="" (
    echo Error: Repository name cannot be empty!
    pause
    exit /b 1
)

:: Create repository URL
set REPO_URL=https://github.com/%USERNAME%/%REPONAME%.git

echo.
echo Repository URL will be: %REPO_URL%
echo.

:: Add remote origin
echo Setting up remote repository...
git remote add origin %REPO_URL% 2>nul
if %errorlevel% neq 0 (
    echo Remote origin already exists, updating URL...
    git remote set-url origin %REPO_URL%
    if %errorlevel% neq 0 (
        echo Error: Failed to configure remote repository
        pause
        exit /b 1
    )
)

:: Verify remote configuration
echo Verifying remote configuration...
git remote -v | findstr %REPONAME% >nul
if %errorlevel% neq 0 (
    echo Error: Failed to verify remote configuration
    pause
    exit /b 1
)
echo ✓ Remote repository configured

:: Push to GitHub
echo.
echo Pushing to GitHub...
echo This will push the 'master' branch and set upstream tracking
echo.

git push -u origin master
if %errorlevel% neq 0 (
    echo.
    echo Error: Failed to push to GitHub!
    echo Please check:
    echo 1. Your internet connection
    echo 2. GitHub credentials (you may need to authenticate)
    echo 3. That the repository exists on GitHub
    echo.
    echo Try creating the repository manually on GitHub first, then run this script again.
    pause
    exit /b 1
)

echo.
echo ========================================
echo 🎉 SUCCESS! Deployment Complete!
echo ========================================
echo.
echo Your Open Account Aggregator project is now on GitHub!
echo Repository URL: https://github.com/%USERNAME%/%REPONAME%
echo.
echo Quick Links:
echo Issues: https://github.com/%USERNAME%/%REPONAME%/issues
echo Pull Requests: https://github.com/%USERNAME%/%REPONAME%/pulls
echo Settings: https://github.com/%USERNAME%/%REPONAME%/settings
echo.
echo Next steps:
echo 1. Visit your repository on GitHub
echo 2. Add a description and topics
echo 3. Configure repository settings
echo 4. Enable GitHub Pages if desired
echo.
pause