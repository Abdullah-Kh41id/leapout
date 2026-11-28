# Leap Out

Stop scrolling. Start doing.

A mobile-first discovery feed for local outdoor and adventure activities around Bolton / Greater Manchester.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- PWA-ready (`manifest.json` + service worker)
- Capacitor Android (`app.leapout` / **Leap Out**) — static export into `out/`

## Run locally

```bash
cd leap-out
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Open on your phone (same Wi‑Fi)

```bash
cd leap-out
npm run dev -- --hostname 0.0.0.0
```

Then find your computer’s local IP and visit `http://<your-ip>:3000` on your phone.

### Find your IP

**macOS / Linux**

```bash
ipconfig getifaddr en0
# or
hostname -I
```

**Windows**

```bash
ipconfig
```

Look for your Wi‑Fi adapter’s IPv4 address (often `192.168.x.x`).

On iPhone Safari you can then use **Share → Add to Home Screen** for the PWA experience.

## Log (personal diary)

Open the **Log** tab to keep a private photo diary. Entries are stored in the browser (`localStorage`) as JSON — no account required.

### Streak logic

- Any day with **at least one** photo entry counts toward the streak.
- Multiple entries on the same day still count as **one** day.
- If you already logged today, the streak counts consecutive days ending today.
- If you have not logged today yet, yesterday still keeps the streak alive until midnight.
- Miss a full calendar day and the streak resets to 0.

### Quick phone test

1. Open the app on your phone → **Log**
2. Tap **+ Add Leap**, pick a photo, add a title, save
3. Confirm the streak becomes **1 day** and the photo appears in today’s grid
4. Add a second leap the same day → streak stays **1**
5. Refresh the page → entries and streak should still be there

## Itinerary (plans)

Open the **Itinerary** tab to plan when you will actually get outside. Plans are stored in the browser (`localStorage`).

### Quick phone test

1. Open the app → **Itinerary**
2. Tap **+ Plan a Leap**, add a title + date (time/note optional), save
3. Confirm it appears under **Upcoming**
4. Tap **Mark done** → it moves to **Done**
5. Refresh → plans persist

## Android APK (Capacitor)

Prerequisites on your machine:

- Node.js 18+
- [Android Studio](https://developer.android.com/studio) (SDK + platform tools)
- JDK 17+ (Android Studio usually installs one)

Log + Itinerary use `localStorage`. Capacitor is configured with `androidScheme: "https"` so that data persists in the app WebView across launches (same origin each time).

### 1. Build the Next.js app (static export)

```bash
cd leap-out
npm install
npm run build
```

This writes the site into `leap-out/out/`.

### 2. Sync into the Android project

```bash
cd leap-out
npx cap sync android
```

Or in one step:

```bash
cd leap-out
npm run cap:sync
```

### 3a. Open in Android Studio

```bash
cd leap-out
npx cap open android
```

Then in Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)**.

### 3b. Build a debug APK from the terminal

```bash
cd leap-out/android
./gradlew assembleDebug
```

Debug APK path:

```text
leap-out/android/app/build/outputs/apk/debug/app-debug.apk
```

Copy that file to your phone and install it (enable “Install unknown apps” if prompted).

### After any web UI change

```bash
cd leap-out
npm run build
npx cap sync android
# then rebuild the APK (Android Studio or ./gradlew assembleDebug)
```
