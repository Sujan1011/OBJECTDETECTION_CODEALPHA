@echo off
echo ========================================
echo    Object Detector DLM Web
echo ========================================
echo.
echo Starting local server...
echo.
echo Choose your preferred method:
echo 1. Python HTTP Server (recommended)
echo 2. Node.js HTTP Server
echo 3. PHP Server
echo 4. Open directly in browser
echo.
set /p choice="Enter your choice (1-4): "

if "%choice%"=="1" (
    echo.
    echo Starting Python HTTP Server...
    echo Server will be available at: http://localhost:8000
    echo Press Ctrl+C to stop the server
    echo.
    python -m http.server 8000
) else if "%choice%"=="2" (
    echo.
    echo Starting Node.js HTTP Server...
    echo Server will be available at: http://localhost:8000
    echo Press Ctrl+C to stop the server
    echo.
    npx http-server -p 8000
) else if "%choice%"=="3" (
    echo.
    echo Starting PHP Server...
    echo Server will be available at: http://localhost:8000
    echo Press Ctrl+C to stop the server
    echo.
    php -S localhost:8000
) else if "%choice%"=="4" (
    echo.
    echo Opening test page in browser...
    start test.html
    echo.
    echo Opening main application in browser...
    start index.html
    echo.
    echo Note: Some features may not work when opening files directly.
    echo For best results, use a local server (options 1-3).
) else (
    echo Invalid choice. Please run the script again.
    pause
    exit /b 1
)

echo.
echo Thank you for using Object Detector DLM Web!
pause
