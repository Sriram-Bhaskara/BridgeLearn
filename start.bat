@echo off
cd /d "%~dp0"
title BridgeLearn - Starting...
echo.
echo ========================================
echo   BridgeLearn - Learning Transfer Detector
echo ========================================
echo.

:: Check if python is available
where python >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH.
    echo Please install Python from https://python.org
    echo.
    pause
    exit /b 1
)

:: Only start a new server if one isn't already running on port 8080
netstat -ano | findstr ":8080" | findstr "LISTENING" >nul 2>&1
if errorlevel 1 (
    echo Starting local server on port 8080...
    start "BridgeLearn Server" /min cmd /c "python -m http.server 8080"
    timeout /t 2 >nul
) else (
    echo Server already running on port 8080.
)

echo Opening BridgeLearn in your default browser...
start "" "http://localhost:8080"

echo.
echo BridgeLearn is running at http://localhost:8080
echo To stop the server, close the "BridgeLearn Server" window.
echo.
timeout /t 3 >nul
