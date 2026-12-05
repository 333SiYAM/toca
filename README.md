# TOCA

A bilingual (English and Bangla) travel guide and trip planner for Bangladesh, built as a web app and packaged for Android with Capacitor.

[![Download APK](https://img.shields.io/badge/Android-Download_toca.apk_(v1.0.0)-2A523D?style=flat-square&logo=android&logoColor=white)](https://github.com/333SiYAM/toca/raw/main/toca.apk)

---

## Download (Android)

You can download the signed Android release directly from this repository:

- **[Download toca.apk (v1.0.0)](https://github.com/333SiYAM/toca/raw/main/toca.apk)**

To install on an Android device, download `toca.apk`, open it from your file manager or browser downloads, and allow installation from unknown sources if prompted. If you have an older build installed, uninstall it first before installing this version.

## Features

- **Destination Guide:** Browse locations across all 8 divisions of Bangladesh with filtering by division and category, search, practical travel notes, and video reels.
- **Live Weather & Safety:** Fetches current conditions and 3-day forecasts from [Open-Meteo](https://open-meteo.com/), alongside local emergency numbers (`999`, Tourist Police `01320-160000`, Disaster Warning `1090`).
- **Map & Directions:** Interactive map view with GPS positioning, division filtering, and Google Maps directions links.
- **Trip & Budget Planner:** Create multi-day itineraries and track expenses in BDT across transport, lodging, food, and activities.
- **Saved Places & Profile:** Bookmark destinations offline, switch between English and Bangla (`বাংলা`), and manage traveler profile details and avatars locally.

## Local Development

### Prerequisites

- Node.js 18+
- Java JDK 21 and Android SDK (only required for Android builds)

### Web App

```bash
npm install --legacy-peer-deps
npm run dev
```

Build the production web bundle:

```bash
npm run build
```

### Android Build

Sync the web bundle into the native Android project:

```bash
npm run build:android
```

To compile a release APK or Play Store App Bundle (`.aab`):

```bash
cd android
./gradlew assembleRelease
./gradlew bundleRelease
```

Release signing uses `android/keystore.properties` (see [`android/keystore.properties.example`](android/keystore.properties.example)). Signing keys and local environment files are excluded from version control.

## Stack

- React 19, TypeScript, Tailwind CSS v4, Vite 8
- Capacitor 8 (Android)
- Open-Meteo (weather data) & Google Maps
