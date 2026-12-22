@echo off
cd /d "%~dp0"
echo ==========================================
echo   Abhay Varshit - Portfolio Build ^& Run
echo ==========================================

if not exist "node_modules" (
    echo [1/3] Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo Failed to install dependencies.
        pause
        exit /b 1
    )
) else (
    echo [1/3] Dependencies already installed.
)

echo [2/3] Building portfolio...
call npm run build
if errorlevel 1 (
    echo Build failed!
    pause
    exit /b 1
)

echo [3/3] Starting development server...
call npm start
pause
