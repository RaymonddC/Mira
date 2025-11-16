@echo off
REM =============================================================================
REM AI Ticket Generator - Windows Setup Script
REM Codegeist 2025 Hackathon Submission
REM =============================================================================

setlocal enabledelayedexpansion

echo.
echo ========================================
echo AI Ticket Generator Setup
echo ========================================
echo.
echo This script will help you set up the Forge app for Codegeist 2025
echo.
pause

REM =============================================================================
REM STEP 1: Check Prerequisites
REM =============================================================================

echo.
echo ========================================
echo Checking Prerequisites
echo ========================================
echo.

REM Check Node.js
where node >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
    echo [OK] Node.js installed: !NODE_VERSION!
) else (
    echo [ERROR] Node.js is not installed
    echo Please install Node.js 18.x or higher from https://nodejs.org/
    pause
    exit /b 1
)

REM Check npm
where npm >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
    echo [OK] npm installed: !NPM_VERSION!
) else (
    echo [ERROR] npm is not installed
    pause
    exit /b 1
)

REM Check Forge CLI
where forge >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    for /f "tokens=*" %%i in ('forge --version') do set FORGE_VERSION=%%i
    echo [OK] Forge CLI installed: !FORGE_VERSION!
) else (
    echo [WARNING] Forge CLI not found
    set /p INSTALL_FORGE="Do you want to install Forge CLI globally? (y/n): "
    if /i "!INSTALL_FORGE!"=="y" (
        echo Installing Forge CLI...
        call npm install -g @forge/cli
        echo [OK] Forge CLI installed successfully
    ) else (
        echo [ERROR] Forge CLI is required. Exiting.
        pause
        exit /b 1
    )
)

REM =============================================================================
REM STEP 2: Forge Login
REM =============================================================================

echo.
echo ========================================
echo Forge Authentication
echo ========================================
echo.

REM Check if already logged in
forge whoami >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    for /f "tokens=*" %%i in ('forge whoami') do set FORGE_USER=%%i
    echo [OK] Already logged in as: !FORGE_USER!
    set /p RELOGIN="Do you want to login with a different account? (y/n): "
    if /i "!RELOGIN!"=="y" (
        echo Logging out...
        forge logout
        echo Opening browser for authentication...
        forge login
        echo [OK] Successfully logged in to Forge
    ) else (
        echo Continuing with current account...
    )
) else (
    echo You need to authenticate with Atlassian Forge
    echo This will open a browser window for authentication...
    pause

    forge login

    forge whoami >nul 2>&1
    if %ERRORLEVEL% EQU 0 (
        for /f "tokens=*" %%i in ('forge whoami') do set FORGE_USER=%%i
        echo [OK] Successfully logged in as: !FORGE_USER!
    ) else (
        echo [ERROR] Login failed. Please try again.
        pause
        exit /b 1
    )
)

REM =============================================================================
REM STEP 3: Install Dependencies
REM =============================================================================

echo.
echo ========================================
echo Installing Dependencies
echo ========================================
echo.

if exist "package.json" (
    echo Installing npm packages...
    call npm install
    if %ERRORLEVEL% EQU 0 (
        echo [OK] Dependencies installed successfully
    ) else (
        echo [ERROR] Failed to install dependencies
        pause
        exit /b 1
    )
) else (
    echo [ERROR] package.json not found. Are you in the correct directory?
    pause
    exit /b 1
)

REM =============================================================================
REM STEP 4: Configure API Keys
REM =============================================================================

echo.
echo ========================================
echo Configure AI Provider API Keys
echo ========================================
echo.
echo You need at least one AI provider API key to use this app.
echo.
echo Options:
echo   1. OpenAI (GPT-4) - Get key from: https://platform.openai.com/api-keys
echo   2. Claude (Anthropic) - Get key from: https://console.anthropic.com/account/keys
echo.

REM Check existing variables
echo Checking for existing API keys...
forge variables list >nul 2>&1

set /p CONFIG_OPENAI="Do you want to configure OpenAI API key? (y/n): "
if /i "!CONFIG_OPENAI!"=="y" (
    set /p OPENAI_KEY="Enter your OpenAI API key (starts with sk-): "
    if not "!OPENAI_KEY!"=="" (
        forge variables set --encrypt OPENAI_API_KEY "!OPENAI_KEY!"
        echo [OK] OpenAI API key configured
    )
)

set /p CONFIG_ANTHROPIC="Do you want to configure Anthropic (Claude) API key? (y/n): "
if /i "!CONFIG_ANTHROPIC!"=="y" (
    set /p ANTHROPIC_KEY="Enter your Anthropic API key (starts with sk-ant-): "
    if not "!ANTHROPIC_KEY!"=="" (
        forge variables set --encrypt ANTHROPIC_API_KEY "!ANTHROPIC_KEY!"
        echo [OK] Anthropic API key configured
    )
)

echo.
echo Current environment variables:
forge variables list

REM =============================================================================
REM STEP 5: Build the App
REM =============================================================================

echo.
echo ========================================
echo Building the App
echo ========================================
echo.

echo Running build...
call npm run build

if %ERRORLEVEL% EQU 0 (
    echo [OK] Build completed successfully
) else (
    echo [ERROR] Build failed. Check the errors above.
    pause
    exit /b 1
)

REM =============================================================================
REM STEP 6: Deploy to Forge
REM =============================================================================

echo.
echo ========================================
echo Deploying to Forge
echo ========================================
echo.

set /p DO_DEPLOY="Do you want to deploy the app now? (y/n): "
if /i "!DO_DEPLOY!"=="y" (
    echo Deploying to Forge (this may take 1-2 minutes)...
    forge deploy

    if %ERRORLEVEL% EQU 0 (
        echo [OK] App deployed successfully
    ) else (
        echo [ERROR] Deployment failed. Check the errors above.
        pause
        exit /b 1
    )
) else (
    echo [WARNING] Skipping deployment. You can deploy later with: forge deploy
)

REM =============================================================================
REM STEP 7: Install on Jira Site
REM =============================================================================

echo.
echo ========================================
echo Install on Jira Site
echo ========================================
echo.

set /p DO_INSTALL="Do you want to install the app on your Jira site now? (y/n): "
if /i "!DO_INSTALL!"=="y" (
    echo Installing app on Jira...
    echo You will be prompted to select your Jira site
    forge install

    if %ERRORLEVEL% EQU 0 (
        echo [OK] App installed successfully
    ) else (
        echo [ERROR] Installation failed. Check the errors above.
        pause
        exit /b 1
    )
) else (
    echo [WARNING] Skipping installation. You can install later with: forge install
)

REM =============================================================================
REM STEP 8: Success & Next Steps
REM =============================================================================

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Your AI Ticket Generator app is ready!
echo.
echo Next steps:
echo.
echo 1. Open your Jira site in a browser
echo 2. Navigate to any issue
echo 3. Look for 'AI Ticket Generator' in the right sidebar
echo 4. Try the sample templates to test the app
echo.
echo Useful commands:
echo   forge tunnel       - Run app locally with hot reloading
echo   forge logs         - View app logs
echo   forge deploy       - Deploy changes to Forge
echo   forge uninstall    - Remove app from Jira site
echo   forge variables    - Manage environment variables
echo.
echo Documentation:
echo   README.md                 - Full setup and usage guide
echo   QUICK_START_JUDGES.md     - Quick evaluation guide
echo   CODEGEIST_SUBMISSION.md   - Hackathon submission details
echo.
echo For Codegeist 2025 submission:
echo   - Record demo video (see DEMO_VIDEO_SCRIPT.md)
echo   - Test thoroughly on clean Jira instance
echo   - Submit to https://codegeist.devpost.com/
echo.
echo [OK] Good luck with Codegeist 2025!
echo.
pause
