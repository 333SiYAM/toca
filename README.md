# 🌿 TOCA – Travel & Explore Bangladesh

**TOCA (Tourism of Crown Asian)** is a bilingual (**English + বাংলা**) Bangladesh travel companion designed with an **Eco-Calm & Organic Minimal** interface for mindful, sustainable exploration across all 8 divisions of Bangladesh.

[![Download TOCA APK](https://img.shields.io/badge/Download_APK-toca.apk_(v1.0.0)-2A523D?style=for-the-badge&logo=android&logoColor=white)](https://github.com/333SiYAM/toca/raw/main/toca.apk)

---

## 📲 Download Android App (`toca.apk`)

Anyone can download and install the signed Android release APK directly:

👉 **[Download toca.apk (Direct Download – ~1.7 MB)](https://github.com/333SiYAM/toca/raw/main/toca.apk)**

### How to Install on Android
1. Tap the **Download APK** button/link above on your Android device (or download to your PC and transfer to your phone).
2. Open the downloaded **`toca.apk`** file.
3. If prompted, allow **Install unknown apps** for your browser or file manager.
4. Tap **Install** and launch **TOCA Travel Bangladesh**.

> **Note:** If you already have an older version of TOCA installed, please uninstall the previous version first before installing the new `toca.apk` so Android updates the launcher icon properly.

---

## ✨ Features

- **🗺️ Explore Bangladesh:** Curated destinations across all 8 divisions (Dhaka, Chattogram, Sylhet, Khulna, Rajshahi, Barishal, Rangpur, Mymensingh) with division/category filters, search, verified heritage guides, and short travel video reels.
- **🌦️ Real-Time Weather & Travel Safety:** Live microclimate forecasts and 3-day outlooks powered by Open-Meteo, plus safety advisories and emergency hotlines (National Emergency `999`, Tourist Police `01320-160000`, Disaster Alert `1090`).
- **📍 Interactive Map:** Google Maps & Satellite exploration with live GPS location, division filters, coordinates, and direct driving directions.
- **🧳 Trip Planner & Budget Calculator (BDT ৳):** Build custom multi-day itineraries and customize transport, lodging, food, and activity budgets in real time for solo, duo, or group trips.
- **🔖 Offline Bookmarks & Bilingual UI:** Save favorite spots locally and switch seamlessly between **English** and **বাংলা**.
- **👤 Traveler Passport & Custom Avatars:** Track visited divisions, personalize your avatar, and manage your traveler profile.

---

## 🚀 Development Setup

### Prerequisites
- Node.js 18+
- Java JDK 21 (for Android builds)
- Android SDK / Android Studio (optional, for compiling APK/AAB)

### Run Locally (Web)

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Run development server
npm run dev

# 3. Build production web bundle
npm run build
```

### Build Android APK / AAB

```bash
# Sync web build to Android project
npm run build:android

# Build release APK and AAB
cd android
./gradlew assembleRelease   # Output: android/app/build/outputs/apk/release/toca.apk
./gradlew bundleRelease     # Output: android/app/build/outputs/bundle/release/app-release.aab
```

> Release signing expects `android/keystore.properties` and a `.jks` keystore file (kept out of git via `.gitignore`). Use `android/keystore.properties.example` as a template.

---

## 📂 Project Structure

```text
toca/
├── src/                    React + TypeScript frontend
│   ├── components/         Modals, navigation, and shared UI
│   ├── tabs/               Explore, Map, Trips, Saved, Profile tabs
│   ├── context/            App & Language state management
│   ├── services/           Live Open-Meteo weather & local auth services
│   └── data/               Bangladesh destinations & localization strings
├── android/                Capacitor native Android project
├── public/                 Static assets, SVG icons, privacy policy
├── server.ts               Express backend & Vite dev server
├── capacitor.config.ts     Capacitor Android configuration
└── toca.apk                Signed release APK ready for direct download
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Tailwind CSS v4 |
| Mobile Runtime | Capacitor 8 (Android) |
| Maps | Google Maps (`@vis.gl/react-google-maps`) & Google Maps Embed |
| Weather | Open-Meteo API (free, live, no API key required) |
| Animation | Motion (`motion/react`) |
| Build Tool | Vite 8 |
