# Product Requirements Document (PRD) — Divine Classes Portal (DCV2.6)

**Version:** 2.6 Cloud Edition  
**Last Updated:** December 2026  
**Repository:** `https://github.com/Anil1310/DCV2.6` (`main`)  
**Live Web App (GitHub Pages):** `https://anil1310.github.io/DCV2.6/`  
**Live Apps Script / Android APK Endpoint:** `AKfycbzlbJUklVvhuJzIDoWv3a3CXY4trX435BiGD1JGIOeuYJC7PiR5lqI15Ymz0kFEpf0P` (`/exec`, **`@322`**)  
**Supabase Project:** `Divine-Classes` (`srjqsofkjizwskqnzyfn`, `ap-south-1`, Postgres 17)

---

## 1. Product Overview

**Divine Classes Portal (DCV2.6)** is a role-based coaching institute management platform supporting **desktop web browsers**, **GitHub Pages**, **Google Apps Script Web App**, and an **Android WebView companion `.apk`**. It unifies student admissions, batch management, attendance, offline exam marks, fee tracking, study material sharing, reports, AI doubt solving, and real-time multi-device synchronization.

### Goals
- Provide a single codebase with full parity across laptop browsers, mobile browsers, Google Apps Script, and Android `.apk`.
- Keep **Supabase** as the primary real-time cloud database with optional **Google Sheets** incremental background backup.
- Deliver instant, clean, role-scoped workflows for **Developer**, **Admin**, **Teacher**, and **Student**.
- Support over-the-air (OTA) web updates to all installed Android `.apk` devices without reinstalling.

---

## 2. User Roles & Access Matrix

| Role | Scope & Permissions |
|---|---|
| **Developer** | Display name: **Anil Kumar Chahar** (`Lead Dev`). Full system access, direct **Settings** sidebar link (hidden from all other roles), **Database: Supabase** & **Manage Institute & Database** profile controls, green Dashboard **Database** sync button, theme/role/photo-upload visibility toggles, Google Sheets backup toggle, demo data lifecycle controls, and all Admin modules. |
| **Admin** | Institute governance: Dashboard (4 KPI cards + green **Database** sync button), **Students**, **Batches**, **Faculty**, **Attendance**, **Offline Marks**, **Reports**, **Study Materials**, **Study Links**, **Results & Gallery**, **Fees & Reminders**, **Access Control**, **Feedback**, **AI Assistant**, **Guide**, **Theme**, and **Database: Supabase** status in profile modal. *(No access to Settings or Developer-only **Manage Institute & Database**.)* |
| **Teacher** | Assigned batches & student rosters, daily/monthly **Attendance** marking, **Offline Marks** grading & PTM report cards, **Reports** (Excel/CSV exports), **Study Materials** uploads, **Study Links**, **Faculty** directory (view all active teacher profiles + edit own profile/ID card), **Results & Gallery**, **Feedback**, **AI Assistant**, **Guide**, and **Theme**. |
| **Student** | Personal dashboard, batch schedule, **Attendance** history (with percentage), **Study Materials** downloads, **Offline Marks** & PTM report cards, **Faculty** directory (view all active teacher profiles), **Study Links**, **Results & Gallery**, fee status, **Feedback**, **AI Assistant**, **Digital Student ID Card**, **Guide**, and **Theme**. |

---

## 3. Core Functional Modules

### 3.1 Unified Shell, Navigation & Header
- **App Shell:** Pinned `fixed inset-0 flex overflow-hidden` so the dark sidebar and header sit flush to the top edge with zero white gap across GitHub Pages, laptop browsers, Apps Script, and Android `.apk`.
- **Circular Header Action Bar** (all buttons styled as crisp circles, right-aligned with explicit desktop & mobile CSS):
  1. **Cloud Sync Button** (`24×24px` circular icon when idle; rotates while syncing; expands briefly on click to show last sync timestamp pill at `22px` height / `Calibri 8pt`).
  2. **Light / Dark Theme Toggle** (`24×24px` circle, Sun/Moon icon).
  3. **Notifications Bell** (`24×24px` circle with unread count badge and dropdown center).
  4. **User Profile Photo / Icon** (circular `rounded-full` avatar displaying the logged-in user’s uploaded photo with automatic fallback to role icon; on Android `.apk`, tapping opens the compact vertically-centered `.profile-dialog-shell` modal with **Sign Out** inside).
  5. **Direct Sign Out Icon (Desktop / Web Browser Only):** Compact circular soft-red **Sign Out** icon button right beside the profile photo — logs out immediately with no popup modal.
- **Mobile `.apk` Header:** Exact 4-icon bar (`24px` buttons 1–3, circular 4th profile photo icon) with clean right alignment (`margin-right: -0.25rem;`) so the 4th photo icon displays fully with no clipping.
- **Organized Sidebar** grouped into `Overview`, `Institute`, `Academics`, `Finance & Access`, and `Engagement` — with flat direct links at the bottom for **Settings** *(Developer only — no collapsible `System` group)*, **Guide**, and **Theme**.
- **Profile Photo Upload & Google Drive Storage:** All profile & faculty/initials avatars across the entire app are **circular (`rounded-full`)**. **Developer** and **Admin** have compact icon-only camera (**Upload/Change**) & trash (**Remove**) buttons (auto-resized to `256×256` JPEG). **Admin & Developer** photos upload directly into Google Drive (`Divine Classes Portal Uploads / Photos / Admin_Developer_Profiles`) via `apiSaveAdminDevPhoto()` with automatic cleanup when removed, synced via `state.settings` / `localStorage` / Supabase. **Teacher** and **Student** self-profile modals show their photos and centered **Sign Out** button (no redundant **Close** button).
- **Centered Compact Profile Modals:** `#modal-backdrop` is locked to exact viewport height (`100vh`/`100dvh`) with flex vertical/horizontal centering; `#modal-content.profile-dialog-shell` (`max-width: 21rem`, compact padding) keeps all 3 profile modals centered from top and bottom on `.apk`.
- **Close (`X`) Icons:** `#111827` in light mode and crisp `#ffffff` in dark mode across all modals.
- **Toast Notifications:** Single compact toast (`1.5s`) reserved for major actions, warnings, and errors.

### 3.2 Standardized Sequential IDs & Sorting
Every table uses natural ascending ID order with standardized prefixes:
- Students: `S001`, `S002`, … (Roll Numbers: `DC-001`, `DC-002`, …)
- Teachers: `T001`, `T002`, …
- Batches: `B001`, `B002`, …
- Attendance: `A001`, `A002`, …
- Offline Tests: `OT001`, `OT002`, …
- Study Materials: `M001`, `M002`, …
- Gallery: `G001`, `G002`, …
- Feedbacks: `F001`, `F002`, …
- Notifications: `N001`, `N002`, …

### 3.3 Dashboard
- 4 KPI cards aligned to the sidebar: **Active Students**, **Active Batches**, **Offline Class Tests**, and **Study Uploads**.

### 3.4 Students & Batches (Separated Modules)
- **Batches** and **Students** are separate sidebar links and pages.
- **Remove from Batch** (red `Remove` button inside Batches): unenrolls the student from that batch **only**; keeps the student in the database and displays **No Batch** in **Students**.
- **Delete Student** (inside **Students**): permanently removes the student (and related attendance records) from local state, Supabase, and the cloud snapshot.
- **Lead Teacher** dropdown in *Create New Batch* filters active teachers with a clean fallback option.

### 3.5 Attendance
- Admin/Developer default to **All Batches** view.
- Future dates are automatically locked (`max` attributes on inputs + guard checks on save).
- Single attendance record enforced per student per day across app, Supabase, and Google Sheets.
- Supports **Present**, **Late**, **Absent**, and **Leave** statuses.
- Immediate upsert to Supabase and instant refresh of all 4 attendance KPI cards.
- Desktop and mobile selectors stay synchronized.

### 3.6 Reports Hub (Admin & Teacher)
- Dedicated **Reports** page providing one-click Excel-compatible `.csv` downloads (UTF-8 BOM, RFC-4180 quoting) for every module (Students, Batches, Attendance, Fees, Offline Marks, Materials, Teachers, Gallery, Feedback, Notifications).

### 3.7 Fees, Marks, Materials, Faculty & Engagement
- **Fees & Reminders (Admin):** Confidential fee ledger, payment recording, bulk/single reminders, printable fee receipt, and CSV export.
- **Offline Marks:** Test creation, grading, remarks, and print-ready PTM report cards.
- **Study Materials:** Batch-scoped or general uploads backed by Google Drive with direct download / Android native share sheet support.
- **Faculty:** All active teacher profiles viewable by both students and teachers (**View Profile** + digital ID card); Admin/Dev can add/edit faculty profiles.
- **Results & Gallery, External Study Links, Feedback, AI Assistant (Gemini):** Full CRUD synced to Supabase.

### 3.8 In-App User Guide (`Guide.html`)
- Interactive **v2.6 Cloud Edition** manual with 4 role tabs (**Admin**, **Teacher**, **Student**, **Dev**), live search, Expand/Collapse All, print support, and dark-mode white close button.
- Works identically on Apps Script / `.apk` (server include) **and** on GitHub Pages / static web (dynamic `fetch('./Guide.html')` loader via `loadGuideHtmlDynamically()`).

### 3.9 Appearance & Accent Theme System
- **Light / Dark Mode** toggle available to all roles.
- **4 Accent Color Options:** **Sky** *(default)*, **Mint**, **Lavender**, and **Navy** (`Indigo` removed).
- Selected accent color applies **strictly to the background of ON toggle switches on the Settings page** (both main Settings view and `SETTINGS CATEGORY` modals such as **Portal Access by Role**). All other buttons, borders, and text retain their original design colors.
- **Theme** menu button enabled for **Developer**, **Admin**, **Teacher**, and **Student** (Developer always retains access).

### 3.10 Settings (Developer Only)
- Strictly hidden and blocked for Admin, Teacher, and Student.
- **Auto-save:** Toggle changes save immediately.
- **Google Sheets Cloud Backup Toggle:** Runs silent background **incremental row-level diff sync** (updates only changed rows/tables without clearing unchanged rows) when toggled ON.
- **Portal Access by Role Matrix:** Toggle per-page access for Admin, Teacher, and Student.
- **Guide, Theme Menu & Profile Photo Upload Visibility Controls:** Per-role toggle switches (`Admin`, `Teacher`, `Student`; Developer always keeps access), persisted to Supabase `settings_config` (`Guide Button Roles`, `Theme Menu Button Roles`, `Profile Photo Roles` — 29 settings rows total).
- **Demo Data Controls:** Seed 5 standardized records per table while preserving `settings_config` / `Settings_Config` and `external_links`.

---

## 4. Technical Architecture & Tech Stack

| Layer | Technology |
|---|---|
| **Frontend (Standalone / GitHub Pages)** | `index.html` (HTML5, Tailwind CSS CDN, Font Awesome 6.4, Vanilla JS, `html2canvas`), dynamic `Guide.html` loader |
| **Frontend (Apps Script Modular)** | `index.html`, `css.html`, `tailwind.html`, `javascript.html`, `attendance.html`, `supabase.html`, `Guide.html`, `Chatbot/`, `Pages/`, `Routes/` |
| **Primary Cloud Database** | **Supabase** (Postgres 17, REST API `/rest/v1/`, Realtime cross-device sync, `db_json` snapshot + 11 relational tables) |
| **Backend & Backup Mirror** | **Google Apps Script** (`Code.js`, `Sheets.js`, `Seeds.js`, `RouteModules.js`, `appsscript.json`) with incremental row-level diff sync to **Google Sheets** and file storage in **Google Drive** |
| **Mobile Companion App** | **Android WebView** (`android/`, SDK 35, `MainActivity.java`) with native speech-to-text, camera/photo chooser, offline screen, native share/download bridge, and OTA updates from Apps Script `/exec` |
| **CI/CD & Deployment** | GitHub (`Anil1310/DCV2.6`, `main`) → GitHub Pages; Google `clasp` scripts (`Automation/4_Deploy_Update.command` for macOS, `Automation/4_Deploy_Update.bat` for Windows) |

### Supabase Schema (12 Tables)
1. `teachers`
2. `batches`
3. `students`
4. `attendance`
5. `offline_tests`
6. `materials`
7. `external_links` *(preserved on data resets)*
8. `gallery`
9. `feedbacks`
10. `notifications`
11. `settings_config` *(preserved on data resets)*
12. `db_json` *(single `main` snapshot key)*

### Key Sync & Reliability Safeguards
- **Reserved-Key Sanitization:** `stripAppsScriptReservedKeys()` removes trailing-underscore keys (such as `__probe__`) before every `google.script.run.apiSyncAllData()` call so Apps Script V8 RPC never rejects payloads.
- **Deduplication:** `dedupeRowsByKey()` prevents Postgres error `21000` during batch upserts.
- **Loop Prevention:** Remote snapshot timestamp tracking prevents redundant cross-device sync loops.
- **Incremental Sheets Sync:** `Sheets.js` performs row-level diffs to avoid clearing or rewriting unchanged rows when Google Sheets Cloud Backup is ON.
- **Local Resilience:** `localStorage` caching keeps the portal usable offline and flushes pending changes once reconnected.

---

## 5. Non-Functional Requirements & Known Considerations
- **Performance:** Instant optimistic UI updates with background Supabase sync and debounced snapshot writes.
- **Compatibility:** Responsive across desktop/laptop browsers, mobile browsers, and Android WebView `.apk`.
- **Security Note (Future Hardening):** Public RLS policies (`FOR ALL TO public`) and client-readable passwords in `students`/`teachers` are suitable for the current prototype/coaching portal setup; migrating to Supabase Auth + row-level tenant/role policies is recommended for higher-assurance production deployments.
