@echo off
echo Starting Bloomzon Expo Development Server...
echo.

REM Kill any processes using port 8081
echo Killing any processes using port 8081...
taskkill /f /im node.exe >nul 2>&1

REM Start the Expo development server on port 8082
echo Starting Expo development server on port 8082...
npx expo start --port 8082 --dev-client

echo.
echo If the QR code doesn't load on your mobile device:
echo 1. Make sure your phone and computer are on the same WiFi network
echo 2. Try scanning the QR code again
echo 3. If still not working, try using the "Tunnel" connection mode
echo 4. Check that the Expo Go app is updated to the latest version
echo.
echo Press Ctrl+C to stop the server
pause