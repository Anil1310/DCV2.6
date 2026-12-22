# Divine Classes — Institute Management Portal (DCV2.6)

A responsive, role-based coaching institute management portal built for **desktop web browsers**, **Google Apps Script**, **GitHub Pages**, and the **Android WebView APK**.

---

## Key Features

- **Role-Based Access Control:** Dedicated workflows and visibility for **Admin**, **Teacher**, **Student**, and **Developer** accounts.
- **Batches & Student Directory:** Create and manage coaching batches, assign faculty, enroll students, and manage active/blocked status.
- **Daily & Monthly Attendance:** Mark daily attendance (`Present`, `Absent`, `Late`, `Leave`) per batch, update saved records, view monthly registers, and let students review their own attendance history.
- **Fees & Reminders:** Track student fee balances, record payments, and send fee notices.
- **Assignments, DPPs & Study Hub:** Share batch-scoped study materials, PDFs, and external learning links.
- **Offline Marks Tracker:** Record test scores and view student performance reports.
- **Cloud Sync & Offline Resilience:** Primary cloud sync via **Supabase REST API** with **Google Sheets / Google Drive** mirror support via Google Apps Script (`Code.js`) and instant local caching.
- **Android App:** Packaged as an Android WebView wrapper (`android/`) with over-the-air updates when deployed to Google Apps Script.

---

## Tech Stack

- **Frontend:** HTML5, Tailwind CSS (`tailwind.html`, `css.html`), Vanilla JavaScript (`javascript.html`, `attendance.html`, `index.html`)
- **Cloud Database:** Supabase (`supabase.html`, `Reset_And_Create_Supabase_Tables.sql`)
- **Backend / Mirror:** Google Apps Script (`Code.js`, `Sheets.js`, `Seeds.js`, `appsscript.json`)
- **Mobile Wrapper:** Android WebView (`android/`)

---

## Project Structure

| File / Folder | Purpose |
|---|---|
| `index.html` | Standalone / GitHub Pages entry point |
| `Code.js` | Google Apps Script backend APIs & Google Sheets/Drive integration |
| `attendance.html` | Attendance marking, monthly register, and student attendance portal |
| `javascript.html` | Core frontend state, routing, batches, students, fees, marks, and settings |
| `supabase.html` | Supabase REST client, real-time/cross-device polling, and cloud sync |
| `css.html` / `tailwind.html` | Styling and Tailwind configuration |
| `Seeds.js` | Default demo data for batches, students, teachers, tests, and materials |
| `Pages/` & `Routes/` | Modular page and route components |
| `Chatbot/` | Built-in assistant UI and backend |
| `android/` | Android WebView project source |
| `Automation/` | `clasp` deployment scripts (`4_Deploy_Update.command`, `4_Deploy_Update.bat`) |
| `PRD.md` / `User_Manual.md` | Product requirements and user/developer documentation |

---

## Deployment

### Google Apps Script (Web App & OTA APK Updates)
Run the included deployment script (requires `@google/clasp`):

```bash
./Automation/4_Deploy_Update.command
```

Or manually:

```bash
clasp push -f
clasp deploy -i AKfycbzlbJUklVvhuJzIDoWv3a3CXY4trX435BiGD1JGIOeuYJC7PiR5lqI15Ymz0kFEpf0P -d "Update"
```

### GitHub / GitHub Pages
Push changes to the `main` branch (`index.html` serves as the standalone web entry point).
