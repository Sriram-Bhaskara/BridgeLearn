@echo off
title BridgeLearn - Stop Server
echo.
echo Stopping any python http.server running on port 8080...
echo.

for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":8080" ^| findstr "LISTENING"') do (
    echo Killing PID %%a
    taskkill /F /PID %%a >nul 2>&1
)

echo.
echo Done. BridgeLearn server stopped.
timeout /t 2 >nul
