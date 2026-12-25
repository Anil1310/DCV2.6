# Reusable Android WebView `.apk` Blueprint — PRD & Technical Spec

**Source Project:** Divine Classes Portal (`DCV2.6`, `V2.6.1`)  
**Last Updated:** December 2026  
**Purpose:** Standalone blueprint capturing every Android `.apk` setting, Gradle config, manifest permission, native JavaScript bridge, download manager, WhatsApp direct share, printing, and WebView UX rule so you can reuse this exact setup in any future web / Apps Script / Supabase app.

---

## 1. Architecture Overview

- **Hybrid Shell:** Native Android `ComponentActivity` hosting a full-screen `WebView` pointing to a live cloud URL (Google Apps Script `/exec`, GitHub Pages, or any HTTPS web app).
- **Over-The-Air (OTA) Updates:** Any UI/JS/business-logic update pushed to the hosted web URL reflects immediately in all installed APKs without rebuilding or reinstalling.
- **Native Rebuild Only When Needed:** Rebuild the `.apk` only when changing Java/Kotlin native code (`MainActivity.java`), `AndroidManifest.xml`, launcher icons, app name, `applicationId`, or Gradle settings.
- **Single-Codebase Parity:** The web app detects the native app via `window.android` / `window.androidBridge` or user-agent token (`DivineClassesAndroid/...`) and gracefully falls back to browser APIs on desktop/mobile web.

```text
Web / Hosted App (HTML + JS + CSS)
   ├── Detects native bridge (window.android / window.androidBridge)
   ├── File downloads ──► saveAndOpenFile() ──► Downloads/<App Folder>/ ──► Auto-open viewer
   ├── WhatsApp share ──► shareFileToWhatsApp() ──► Downloads/<App Folder>/ ──► WhatsApp attached
   ├── Voice typing   ──► androidVoiceInput.startListening() ──► Native SpeechRecognizer
   ├── Cloud sync     ──► androidSupabase.syncStateToCloud() / onAppReady()
   └── HTTP downloads ──► WebView DownloadListener ──► Android DownloadManager
```

---

## 2. Gradle, SDK & Build Configuration

Use these exact baseline versions in `android/app/build.gradle`:

| Setting | Value | Notes |
|---|---|---|
| `compileSdk` | `35` | Android 15 SDK |
| `targetSdk` | `35` | Scoped storage + Android 11+ `<queries>` required |
| `minSdk` | `26` | Android 8.0+ (covers modern devices cleanly) |
| `Java compatibility` | `JavaVersion.VERSION_17` | Build with OpenJDK 17 (`openjdk@17`) |
| `applicationId` | `com.divineclasses.portal` | **Change per new app** |
| `versionCode` / `versionName` | Integer / `V2.6.1` | Increment on every APK release |
| `outputFileName` | `<App Name>.<versionName>.apk` | Custom readable APK filename |
| `minifyEnabled` | `false` (default) | If enabling R8/ProGuard, apply rules below |
| `lint` | `checkReleaseBuilds = false`, `abortOnError = false` | Prevents preview JDK lint crashes |

### Required ProGuard / R8 Rules (`android/app/proguard-rules.pro`)
Always keep `@JavascriptInterface` methods and WebView clients so release builds never strip native bridges:

```pro
-keepattributes JavascriptInterface
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keepclassmembers class * extends android.webkit.WebChromeClient {
    public *;
}
-keepclassmembers class * extends android.webkit.WebViewClient {
    public *;
}
```

### Local Signing Config (`android/local.properties` — keep gitignored)
Never commit `.jks` keystores or passwords to Git in future projects. Put them in `local.properties`:

```properties
sdk.dir=/Users/<username>/Library/Android/sdk
RELEASE_STORE_FILE=<app-name>-release.jks
RELEASE_STORE_PASSWORD=<strong-password>
RELEASE_KEY_ALIAS=<alias>
RELEASE_KEY_PASSWORD=<strong-password>
```

---

## 3. `AndroidManifest.xml` Requirements

### Permissions
| Permission | Purpose |
|---|---|
| `android.permission.INTERNET` | Load cloud web app & APIs |
| `android.permission.ACCESS_NETWORK_STATE` | Offline detection & auto-reconnect |
| `android.permission.RECORD_AUDIO` | Native voice input bridge |
| `android.permission.CAMERA` | Camera capture in `<input type="file">` picker (`required="false"`) |
| `android.permission.ACCESS_FINE_LOCATION` | Optional geolocation support in WebView |
| `android.permission.ACCESS_COARSE_LOCATION` | Optional geolocation support in WebView |

> **No storage permission needed** on Android 10+ (API 29+) when saving via `MediaStore.Downloads`.

### Android 11+ Package Visibility (`<queries>`)
Required so WhatsApp direct share, speech recognition, browser links, phone calls, and email links work reliably:

```xml
<queries>
    <package android:name="com.whatsapp" />
    <package android:name="com.whatsapp.w4b" />
    <intent>
        <action android:name="android.speech.RecognitionService" />
    </intent>
    <intent>
        <action android:name="android.intent.action.VIEW" />
        <category android:name="android.intent.category.BROWSABLE" />
        <data scheme="https" />
    </intent>
    <intent>
        <action android:name="android.intent.action.VIEW" />
        <category android:name="android.intent.category.BROWSABLE" />
        <data scheme="http" />
    </intent>
    <intent>
        <action android:name="android.intent.action.VIEW" />
        <data scheme="tel" />
    </intent>
    <intent>
        <action android:name="android.intent.action.VIEW" />
        <data scheme="mailto" />
    </intent>
</queries>
```

### `<activity>` & `<application>` Settings
- `android:allowBackup="false"` (prevents stale WebView session restores across devices)
- `android:usesCleartextTraffic="true"` (only if needed for local testing; prefer HTTPS in production)
- `android:configChanges="orientation|screenSize|keyboardHidden"` (prevents WebView reload on rotation/keyboard)
- `android:theme="@style/Theme.<App>.Splash"` (branded splash screen)

---

## 4. `WebView` & `WebSettings` Configuration

| Setting | Value | Why |
|---|---|---|
| `setJavaScriptEnabled(true)` | `true` | Required for SPA / web app |
| `setDomStorageEnabled(true)` | `true` | Enables `localStorage` / `sessionStorage` |
| `setDatabaseEnabled(true)` | `true` | Enables WebView storage DBs |
| `setCacheMode(LOAD_NO_CACHE)` | `LOAD_NO_CACHE` | Guarantees fresh OTA deployments on reopen |
| `setMediaPlaybackRequiresUserGesture(true)` | `true` | Prevents unexpected autoplay |
| `setMixedContentMode(MIXED_CONTENT_ALWAYS_ALLOW)` | `ALWAYS_ALLOW` | Prevents blocked third-party assets if mixed |
| `setSupportMultipleWindows(true)` | `true` | Supports `window.open` / OAuth popups |
| `setJavaScriptCanOpenWindowsAutomatically(true)` | `true` | Allows programmatic link opening |
| `setGeolocationEnabled(true)` | `true` | Optional browser geolocation API |
| `setUserAgentString(... + " <AppToken>/2.5")` | Appended token | Reliable server/client APK detection |
| `CookieManager.setAcceptThirdPartyCookies(webView, true)` | `true` | Required for Google Apps Script / auth cookies |
| `shouldOverrideUrlLoading` | Main frame only | Never intercept iframes or Supabase/CDN calls; open non-app hosts externally |

---

## 5. Native JavaScript Bridge Contract

Expose these `@JavascriptInterface` objects in `MainActivity.java`:

| JS Object Name | Java Class | Methods | Purpose |
|---|---|---|---|
| `window.android` & `window.androidBridge` | `AndroidExternalLinkBridge` | `openExternal(url)`<br>`openUrl(url)`<br>`saveAndOpenFile(base64Data, filename, mimeType)`<br>`shareFileToWhatsApp(base64Data, filename, mimeType, text)` | External links, saving to `Downloads/<App Folder>/` + auto-open, direct WhatsApp image/file sharing |
| `window.androidVoiceInput` | `AndroidVoiceInputBridge` | `startListening()`<br>`stopListening()` | Native speech-to-text returned to input box (user reviews before sending) |
| `window.androidSupabase` | `AndroidSupabaseBridge` | `syncStateToCloud(jsonState)`<br>`getWebAppUrl()`<br>`onAppReady()` | Native cloud sync helper, URL lookup, splash-screen dismissal signal |

> **Security best practice:** Verify `currentUri` scheme is `https` and host matches `APP_HOSTS` before sensitive native actions like microphone access.

---

## 6. File Downloads & Dedicated Folder Spec

### Requirements
Every downloaded file — **Excel/CSV (`.csv`, `.xlsx`), PDF (`.pdf`), and Images (`.jpg`, `.png`)** — must:
1. Be saved into a **visible, dedicated folder**: **`Downloads/<App Name>/`** (e.g., `Downloads/Divine Classes/`).
2. Show a clear confirmation Toast: `Saved to Downloads/<App Name>/<filename>`.
3. **Open immediately** after download so the user can view, print, or share it right away.

### Implementation Rules
- **For `Blob` / generated files (Excel CSV, canvas JPG, client-side PDF):**
  - Web app calls `saveAndOpenFile(base64DataUrl, filename, mimeType)`.
  - On **Android 10+ (API 29+):** insert into `MediaStore.Downloads.EXTERNAL_CONTENT_URI` with `RELATIVE_PATH = Environment.DIRECTORY_DOWNLOADS + "/<App Name>"`, write bytes while `IS_PENDING = 1`, then set `IS_PENDING = 0`.
  - On **Android 8–9 (API 26–28):** write directly to `Downloads/<App Name>/` and call `MediaScannerConnection.scanFile(...)`.
  - Immediately open using `Intent.ACTION_VIEW` with `FLAG_GRANT_READ_URI_PERMISSION | FLAG_ACTIVITY_NEW_TASK`. If no viewer app is installed, fall back to `Intent.ACTION_SEND` chooser.
- **For regular HTTP/HTTPS links (`<a href="...">`):**
  - Register `webView.setDownloadListener(...)` and enqueue via Android `DownloadManager` with:
    - `setDestinationInExternalPublicDir(Environment.DIRECTORY_DOWNLOADS, "<App Name>/" + fileName)`
    - `VISIBILITY_VISIBLE_NOTIFY_COMPLETED`
    - Copy cookies (`CookieManager.getCookie(url)`) and `User-Agent` headers.
- **Web Browser Fallback (`downloadBlob`):**
  - Do **not** set `anchor.target = '_blank'` on `blob:` URLs (breaks downloads in iframes/browsers).
  - Revoke object URLs after ~10 seconds (not immediately) and include a `FileReader.readAsDataURL` fallback.

---

## 7. Direct WhatsApp Image & File Sharing Spec

### Requirements
Tapping the **Share / WhatsApp** button on an ID card, fee receipt, or report card must open **WhatsApp directly with the actual image attached** (ready to pick a contact/group and tap Send).

### Implementation Rules
1. Native method `shareFileToWhatsApp(base64Data, filename, mimeType, text)`:
   - Saves the file into **`Downloads/<App Name>/`** (so the user also keeps a copy).
   - Builds `Intent.ACTION_SEND` with `EXTRA_STREAM` (the `MediaStore` content URI), `EXTRA_TEXT` (caption), and `FLAG_GRANT_READ_URI_PERMISSION`.
   - Tries `com.whatsapp` first, then `com.whatsapp.w4b` (WhatsApp Business), then falls back to the standard Android `createChooser(...)` share sheet.
2. **Generate crisp, offline-safe JPG images via HTML5 `<canvas>`** (840×1060, rounded card, gradient header, circular photo/initials avatar, details box, footer) — avoids `html2canvas` CORS failures and works 100% offline.
3. **Platform limitations to expect:**
   - **Android APK:** Opens WhatsApp with image attached; user still taps Send (WhatsApp blocks silent auto-sending).
   - **Mobile Browser:** Uses `navigator.share({ files: [file], title, text })`.
   - **Desktop Browser:** WhatsApp Web (`wa.me`) cannot attach files via URL, so download the image and prompt user to attach it.

---

## 8. Printing & Export Rules (Web + APK)

- **Print CSS (`@media print`):** When using a `fixed inset-0 flex overflow-hidden` app shell, **do not** rely on `visibility: hidden` alone — it clips printed pages. Instead:
  ```css
  @media print {
      html, body { height: auto !important; overflow: visible !important; background: #fff !important; }
      body > *:not(#printable-area) { display: none !important; }
      #printable-area { display: block !important; position: static !important; width: 100% !important; }
      #printable-area .no-print, .no-print { display: none !important; }
  }
  ```
- **Safe Print Helper (`triggerSafePrint`):** Clone the target element into `#printable-area`, strip `.no-print` buttons, print after a short delay, and clean up on `afterprint`. Show a helpful toast on mobile WebView if direct printing isn't supported.
- **Excel/CSV Export Hygiene:**
  - Prefix CSV with UTF-8 BOM `\uFEFF` so Excel displays symbols (`₹`, accents) properly.
  - Always unwrap object values (e.g., `{ score, remarks }` → `score`) so Excel never prints `[object Object]`.

---

## 9. Mobile WebView UX Standards

- **Branded Loading Screen:** Shows logo + progress bar until `onAppReady()` / page load finishes.
- **Branded Offline Screen:** Shown on network loss or page load errors (hides raw backend URLs) with automatic reconnect when network returns.
- **Fixed App Shell:** `fixed inset-0 flex overflow-hidden` removes top white gap inside Android WebView.
- **Compact Circular Header (Mobile APK):** 4 right-aligned circular buttons (Sync, Theme, Notifications, Profile Photo/Avatar). On desktop web, optionally add a 5th circular Sign Out button.
- **Centered Compact Modals:** Lock modal backdrop to `100vh`/`100dvh` with flex centering so modals never get stuck at top/bottom on phones.
- **File Chooser / Camera:** Support `WebChromeClient.onShowFileChooser(...)` requesting `CAMERA` permission on first use and offering camera + gallery options.

---

## 10. Build, Verify & Release Commands

```bash
# 1. Build Debug APK (macOS with Homebrew OpenJDK 17)
cd android
JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home ./gradlew assembleDebug --no-daemon

# 2. Build Signed Release APK (after adding keystore creds to local.properties)
JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home ./gradlew clean assembleRelease --no-daemon

# 3. Verify APK signature
apksigner verify --verbose "app/build/outputs/apk/release/<App Name>.<version>.apk"

# 4. Push OTA web updates (Google Apps Script)
clasp push -f
clasp deploy -i <DEPLOYMENT_ID> -d "Release description"
```

---

## 11. Quick Reuse Checklist for Your Next App

- [ ] Change `applicationId`, `versionCode`, `versionName`, and `outputFileName` in `android/app/build.gradle`.
- [ ] Update `APP_URL` and `APP_HOSTS` in `MainActivity.java`.
- [ ] Rename the download folder `"Divine Classes"` → `"<Your New App>"` in `MainActivity.java` (both `DownloadListener` and `saveAndOpenBase64File`).
- [ ] Replace launcher icons (`res/mipmap-*`) and `android:label` in `AndroidManifest.xml`.
- [ ] Append a unique user-agent token (e.g., `MyNewAppAndroid/1.0`) in `MainActivity.java`.
- [ ] Generate a fresh `.jks` release keystore for the new app and keep it **outside Git** (add `*.jks` to `.gitignore`).
- [ ] Copy `downloadBlob()`, `shareBlobToWhatsApp()`, `fallbackDownloadBlob()`, `triggerSafePrint()`, and `@media print` CSS into the new web app.
- [ ] Test on a real Android phone: offline screen, camera upload, voice input, Excel/JPG/PDF auto-open in `Downloads/<Your New App>/`, and direct WhatsApp image sharing.
