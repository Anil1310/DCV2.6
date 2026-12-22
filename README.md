# Divine Classes — Institute Management Portal (DCV2.6)

A responsive, role-based coaching institute management portal built for **desktop web browsers**, **Google Apps Script**, **GitHub Pages**, and the **Android WebView APK**.

---

## Key Features

- **Role-Based Access Control:** Dedicated dashboards, navigation, and permissions for **Admin**, **Teacher**, **Student**, and **Developer** accounts.
- **Batches & Student Directory:** Create and manage coaching batches, assign faculty, enroll students, and manage active/blocked status.
- **Daily & Monthly Attendance:** Mark daily attendance (`Present`, `Absent`, `Late`, `Leave`) per batch across desktop and mobile views, edit saved records, view monthly registers, and let students review their own attendance history.
- **Fees & Reminders:** Track student fee balances, record payments, and send fee notices.
- **Assignments, DPPs & Study Hub:** Upload and share batch-scoped study materials (with Google Drive support) and external learning links.
- **Offline Marks Tracker:** Record test scores and view student performance reports.
- **Faculty Management, Results & Gallery, Feedback:** Manage faculty profiles, showcase results/campus gallery, and collect student/parent/teacher feedback.
- **AI Chatbot Assistant:** Built-in portal assistant (`Chatbot/`) with native speech-to-text support in the Android app.
- **Real-Time Cloud Sync & Offline Resilience:** Supabase-first startup with **Supabase Realtime** cross-device sync (`supabase.html`), **Google Sheets / Google Drive** mirror via Google Apps Script (`Code.js`, `Sheets.js`), and instant local caching.
- **Developer Controls & Data Lifecycle:** Configurable institute settings, role visibility, theme/accent palette, controlled demo mode, and safe clear/reset tools.
- **Android Companion App:** Packaged as an Android WebView wrapper (`android/`) with native speech recognition, camera/photo picker, branded offline screen, and over-the-air (OTA) updates from Google Apps Script.

---

## Tech Stack

- **Frontend:** HTML5, Tailwind CSS (`tailwind.html`, `css.html`), Vanilla JavaScript (`javascript.html`, `attendance.html`, `index.html`)
- **Cloud Database:** Supabase REST API & Realtime (`supabase.html`)
- **Backend / Mirror:** Google Apps Script (`Code.js`, `Sheets.js`, `Seeds.js`, `appsscript.json`)
- **Mobile Wrapper:** Android WebView (`android/`, SDK 35)

---

## Project Structure

| File / Folder | Purpose |
|---|---|
| `index.html` | Standalone / GitHub Pages entry point |
| `Code.js` | Google Apps Script backend APIs, Google Sheets & Drive integration |
| `attendance.html` | Attendance marking, monthly register, and student attendance portal |
| `javascript.html` | Core frontend state, routing, batches, students, fees, marks, and settings |
| `supabase.html` | Supabase REST client, Realtime listeners, and cross-device sync |
| `css.html` / `tailwind.html` | Custom styles and Tailwind CSS configuration |
| `Sheets.js` | Google Sheets mirror helpers |
| `Seeds.js` | Default demo data for batches, students, teachers, tests, and materials |
| `PageModules.html` / `RouteModules.js` | Module loaders for pages and routes |
| `Pages/` & `Routes/` | Modular page and route components |
| `Chatbot/` | Built-in assistant UI and backend |
| `Guide.html` | In-app guide view |
| `Reset_And_Create_Supabase_Tables.sql` | Creates/resets all required Supabase tables |
| `Create_Supabase_Demo_Data.sql` | Populates sample data in Supabase |
| `Clear_Supabase_Data.sql` | Clears data from Supabase tables while preserving structure |
| `android/` | Android Studio WebView project (see `android/README.md`) |
| `Automation/` | `clasp` deployment scripts (`4_Deploy_Update.command`, `4_Deploy_Update.bat`) and automation tools |
| `PRD.md` / `Update.Md` | Product requirements and release changelog |
| `User_Manual.md` / `User_Manual_Developer.md` | End-user and developer manuals |

---

## Setup & Deployment

### 1. Supabase Database Setup
Run the SQL scripts in your Supabase SQL Editor as needed:
- **Initial / Clean Schema:** `Reset_And_Create_Supabase_Tables.sql`
- **Optional Demo Data:** `Create_Supabase_Demo_Data.sql`
- **Clear Data Only:** `Clear_Supabase_Data.sql`

### 2. Google Apps Script (Web App & OTA APK Updates)
Run the included deployment script (requires `@google/clasp`):

```bash
./Automation/4_Deploy_Update.command
```

Or manually:

```bash
clasp push -f
clasp deploy -i AKfycbzlbJUklVvhuJzIDoWv3a3CXY4trX435BiGD1JGIOeuYJC7PiR5lqI15Ymz0kFEpf0P -d "Update"
```

### 3. GitHub / GitHub Pages
Push changes to the `main` branch (`index.html` serves as the standalone web entry point).

### 4. Android APK Build
From the `android/` directory (see `android/README.md` for signing details):

```bash
./gradlew assembleDebug
# or for release:
./gradlew clean assembleRelease
```
