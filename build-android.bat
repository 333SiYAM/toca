@echo off
REM =====================================================
REM  TOCA Travel Bangladesh - One-click Android Builder
REM  Builds both APK (sideload) and AAB (Play Store)
REM =====================================================

echo.
echo ======================================================
echo   TOCA Travel Bangladesh - Android Release Build
echo ======================================================
echo.

set "JAVA_HOME=C:\Program Files\Java\jdk-21"
set "ANDROID_HOME=C:\Users\ACER\AppData\Local\Android\Sdk"
set "PATH=%JAVA_HOME%\bin;%ANDROID_HOME%\platform-tools;%PATH%"

REM Step 1: Build web app
echo [1/4] Building React web app...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Web build failed! Check TypeScript errors above.
    pause
    exit /b 1
)
echo       Web build complete!

REM Step 2: Sync to Android
echo [2/4] Syncing web assets to Android...
call npx cap sync android
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Capacitor sync failed!
    pause
    exit /b 1
)
echo       Sync complete!

REM Step 3: Build release APK
echo [3/4] Building release APK...
cd android
call gradlew.bat assembleRelease
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: APK build failed! Make sure Android SDK is installed.
    cd ..
    pause
    exit /b 1
)
echo       APK built!

REM Step 4: Build AAB for Play Store
echo [4/4] Building AAB for Play Store...
call gradlew.bat bundleRelease
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: AAB build failed!
    cd ..
    pause
    exit /b 1
)
cd ..

echo.
echo ======================================================
echo   BUILD SUCCESSFUL!
echo ======================================================
echo.
echo   APK (sideload):  android\app\build\outputs\apk\release\toca.apk
echo   AAB (PlayStore): android\app\build\outputs\bundle\release\app-release.aab
echo.
echo   Upload the AAB to Google Play Console!
echo.
pause
