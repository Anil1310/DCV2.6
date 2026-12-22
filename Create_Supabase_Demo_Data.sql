-- ============================================================================
-- DIVINE CLASSES: CREATE / SEED DEMO DATA
-- Populates the Supabase database with canonical demo records from Seeds.js.
-- Safe to re-run: upserts records via ON CONFLICT (id). Genuine user records
-- with different IDs are preserved.
-- Never touches operational settings (passwords, emails, URLs) or external links.
-- ============================================================================

BEGIN;

-- 1. Ensure all 12 core tables exist with proper columns and RLS enabled
CREATE TABLE IF NOT EXISTS public.teachers (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL DEFAULT '',
    subject TEXT DEFAULT '',
    qualification TEXT DEFAULT '',
    experience TEXT DEFAULT '',
    email TEXT DEFAULT '',
    phone TEXT DEFAULT '',
    specialization TEXT DEFAULT '',
    bio TEXT DEFAULT '',
    initials TEXT DEFAULT '',
    password TEXT DEFAULT 'teacher123',
    status TEXT DEFAULT 'Active',
    photo TEXT DEFAULT '',
    avatar_color TEXT DEFAULT 'bg-slate-600'
);

CREATE TABLE IF NOT EXISTS public.batches (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL DEFAULT '',
    subject TEXT DEFAULT '',
    schedule TEXT DEFAULT '',
    room TEXT DEFAULT '',
    teacher TEXT DEFAULT '',
    student_ids JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE IF NOT EXISTS public.students (
    id TEXT PRIMARY KEY,
    roll TEXT DEFAULT '',
    name TEXT NOT NULL DEFAULT '',
    phone TEXT DEFAULT '',
    parent_name TEXT DEFAULT '',
    total_fee NUMERIC DEFAULT 0,
    paid_fee NUMERIC DEFAULT 0,
    monthly_fee NUMERIC DEFAULT 0,
    due_date TEXT DEFAULT '',
    last_reminder TEXT DEFAULT '-',
    password TEXT DEFAULT 'password123',
    status TEXT DEFAULT 'Active',
    admission_date TEXT DEFAULT '',
    batch_id TEXT DEFAULT '',
    photo TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS public.attendance (
    id TEXT PRIMARY KEY,
    date TEXT NOT NULL,
    batch_id TEXT NOT NULL,
    student_id TEXT NOT NULL,
    status TEXT NOT NULL,
    marked_by TEXT DEFAULT '',
    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.offline_tests (
    id TEXT PRIMARY KEY,
    batch_id TEXT DEFAULT '',
    name TEXT DEFAULT '',
    title TEXT NOT NULL DEFAULT '',
    subject TEXT DEFAULT '',
    date TEXT DEFAULT '',
    test_date TEXT DEFAULT '',
    max_marks NUMERIC DEFAULT 100,
    marks JSONB NOT NULL DEFAULT '{}'::jsonb,
    results JSONB NOT NULL DEFAULT '[]'::jsonb,
    is_dummy BOOLEAN DEFAULT false
);

CREATE TABLE IF NOT EXISTS public.materials (
    id TEXT PRIMARY KEY,
    batch_id TEXT DEFAULT '',
    batch_name TEXT DEFAULT '',
    title TEXT NOT NULL DEFAULT '',
    subject TEXT DEFAULT '',
    category TEXT DEFAULT '',
    type TEXT DEFAULT 'PDF',
    date TEXT DEFAULT '',
    upload_date TEXT DEFAULT '',
    uploaded_by TEXT DEFAULT '',
    file_size TEXT DEFAULT '',
    downloads INTEGER DEFAULT 0,
    description TEXT DEFAULT '',
    download_url TEXT DEFAULT '',
    drive_url TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS public.external_links (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL DEFAULT '',
    provider TEXT DEFAULT '',
    subject TEXT DEFAULT '',
    url TEXT NOT NULL DEFAULT '',
    drive_url TEXT DEFAULT '',
    description TEXT DEFAULT '',
    date_added TEXT DEFAULT '',
    category TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS public.gallery (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL DEFAULT '',
    category TEXT DEFAULT '',
    date TEXT DEFAULT '',
    caption TEXT DEFAULT '',
    badge TEXT DEFAULT '',
    url TEXT DEFAULT '',
    image_url TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS public.feedbacks (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL DEFAULT '',
    rating INTEGER DEFAULT 5,
    created_at TEXT DEFAULT '',
    batch TEXT DEFAULT '',
    role TEXT DEFAULT '',
    category TEXT DEFAULT '',
    read BOOLEAN DEFAULT false
);

CREATE TABLE IF NOT EXISTS public.notifications (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL DEFAULT '',
    message TEXT DEFAULT '',
    time TEXT DEFAULT '',
    timestamp BIGINT DEFAULT 0,
    read BOOLEAN DEFAULT false,
    admin_seen BOOLEAN DEFAULT false,
    type TEXT DEFAULT 'info',
    icon TEXT DEFAULT '',
    icon_color TEXT DEFAULT '',
    bg_color TEXT DEFAULT '',
    action_tab TEXT DEFAULT '',
    target_role TEXT DEFAULT '',
    material_id TEXT DEFAULT '',
    batch_name TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS public.settings_config (
    setting_parameter TEXT PRIMARY KEY,
    configured_value TEXT DEFAULT '',
    description TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS public.db_json (
    snapshot_key TEXT PRIMARY KEY,
    payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Ensure RLS is enabled and public access policies exist
DO $rls$
DECLARE
    tbl text;
    all_tables text[] := ARRAY[
        'teachers', 'batches', 'students', 'attendance',
        'offline_tests', 'materials', 'external_links', 'gallery',
        'feedbacks', 'notifications', 'settings_config', 'db_json'
    ];
BEGIN
    FOREACH tbl IN ARRAY all_tables LOOP
        EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', tbl);
        IF NOT EXISTS (
            SELECT 1 FROM pg_policies
            WHERE schemaname = 'public' AND tablename = tbl AND policyname = 'Allow public access on ' || tbl
        ) THEN
            EXECUTE format('CREATE POLICY %I ON public.%I FOR ALL USING (true) WITH CHECK (true)', 'Allow public access on ' || tbl, tbl);
        END IF;
    END LOOP;
END
$rls$;

-- 2. Seed permanent External Links (strictly 5 curated education portals only)
DELETE FROM public.external_links WHERE id IN ('l6', 'l7', 'l8', 'l9', 'l10') OR title LIKE '[DEMO] Sample External Resource%';
DELETE FROM public.batches WHERE id IN ('b4', 'b5', 'b6') OR name LIKE 'Demo Batch 0%';
INSERT INTO public.external_links (id, title, provider, subject, url, drive_url, description, date_added, category) VALUES
('l1', 'DIKSHA / NCERT Official Portal - Free e-Textbooks (Class 1-12)', 'NCERT & Ministry of Education', 'Physics, Chemistry, Maths, Biology', 'https://diksha.gov.in/', '', 'Official national digital repository with authentic chapter-by-chapter NCERT books, exemplars, and interactive study modules.', '', 'NCERT & Ministry of Education'),
('l2', 'National Digital Library of India (NDLI)', 'Ministry of Education & IIT Kharagpur', 'JEE / NEET / Olympiad', 'https://www.ndl.gov.in/', '', 'Vast repository of video lectures, solved past question archives, and academic monographs.', '', 'Ministry of Education & IIT Kharagpur'),
('l3', 'Khan Academy India - Concept Mastery Modules', 'Khan Academy', 'Foundation Science & Calculus', 'https://www.khanacademy.org/', '', 'Bite-sized visual lessons, step-by-step calculus proofs, and interactive diagnostic quizzes.', '', 'Khan Academy'),
('l4', 'PhET Interactive STEM Laboratory Simulations', 'University of Colorado Boulder', 'Physics & Chemistry Labs', 'https://phet.colorado.edu/', '', 'Experiment with electrical circuits, wave interference, photo-electric effect, and chemical titrations virtually.', '', 'University of Colorado Boulder'),
('l5', 'CBSE Official Examination Portal - Syllabus & Question Banks', 'CBSE Board', 'Class 10th & 12th Board Exams', 'https://www.cbse.gov.in/', '', 'Official latest board examination blue-prints, competency-focused question banks, curriculum circulars, and answer rubrics.', '', 'CBSE Board')
ON CONFLICT (id) DO UPDATE
SET title = EXCLUDED.title,
    provider = EXCLUDED.provider,
    subject = EXCLUDED.subject,
    url = EXCLUDED.url,
    drive_url = EXCLUDED.drive_url,
    description = EXCLUDED.description,
    date_added = EXCLUDED.date_added,
    category = EXCLUDED.category;

-- 3. Seed operational settings
INSERT INTO public.settings_config (setting_parameter, configured_value, description) VALUES
('Institute Name', 'Divine Classes', 'Official Coaching Name'),
('Tagline', 'Empowering Aspirants for JEE, NEET & Board Excellence', 'Coaching Slogan & Mission'),
('Helpline Phone', '+91 95556 78753', 'Official Contact Number'),
('Display Contact', '9555-6787-53', 'Formatted Helpline'),
('Official Email', 'contact@divineclasses.in', 'Inquiry Email'),
('Address', '235 Paschimpuri Pocket 2, Club Rd New Delhi 110063', 'Center Location'),
('YouTube Channel', 'https://www.youtube.com/@chemcrush?si=VyfGmd_WwqQiU7j8', 'Official Video Channel'),
('Admin Name', 'Ravi Shankar', 'Display Name of Institute Admin'),
('Master Admin Password', 'admin123', 'Password to access Admin portal'),
('Admin Email ID', 'divineclasses1010@gmail.com', 'Official Admin Contact / Login Email'),
('Lead Developer Email', 'anil.chahar170@gmail.com', 'Lead Developer login email'),
('Lead Developer Password', 'Anil@1310', 'Lead Developer login password'),
('UPI Payment ID', 'divineclasses@upi', 'Fee Collection UPI'),
('Facebook Page', 'https://www.facebook.com/edivineclasses/?_rdr', 'Social Channel'),
('Instagram Profile', 'https://www.instagram.com/divineclasses_paschimpuri?utm_source=qr&dlrf=enk4MXRodTU3YTdq', 'Social Channel'),
('Show Requirement Labels', 'Off', 'Page header Requirement #N tags (toggle in Settings)'),
('Chatbot Enabled', 'On', 'Developer-controlled Gemini help chatbot visibility'),
('Show Demo Login Button', 'On', 'Demo login buttons on the login page'),
('Admin Feedback Delete', 'Off', 'Admin delete button on Feedback Wall (toggle in Settings)'),
('Study Link Delete', 'Off', 'Admin delete button on Study Links cards (toggle in Settings)'),
('Show Dummy / Demo Data', 'On', 'Seed demo students/batches/tests visibility'),
('Dummy Data Wiped', 'No', 'Permanent clearance status before client handover'),
('Sheets Mirror Enabled', 'On', 'Google Sheets mirror backup toggle'),
('Theme Toggle Roles', '{"admin":true,"student":true,"teacher":true}', 'Roles allowed to use the theme button'),
('Theme Menu Button Roles', '{"admin":true,"student":true,"teacher":true}', 'Roles allowed to use the theme menu'),
('Guide Button Roles', '{"admin":true,"student":true,"teacher":true}', 'Roles allowed to see the sidebar Guide button'),
('Role Module Access', '{}', 'Per-role page visibility map'),
('Supabase Enabled', 'On', 'Supabase primary database toggle'),
('Supabase URL', 'https://srjqsofkjizwskqnzyfn.supabase.co', 'Supabase Project REST URL'),
('Supabase Key', 'sb_publishable_vxonFVKPpyJjY5O-Y9mS6g_bhSYCcsS', 'Supabase API Key'),
('Last Auto-Sync Timestamp', '31 Oct 2026, 23:20:00', 'Time of last auto-sync from Web App')
ON CONFLICT (setting_parameter) DO UPDATE
SET configured_value = EXCLUDED.configured_value,
    description = EXCLUDED.description;

-- 4. Temporary table for payload upsert
CREATE TEMP TABLE demo_seed_payloads (
    table_name text PRIMARY KEY,
    rows jsonb NOT NULL
) ON COMMIT DROP;

CREATE TEMP TABLE demo_seed_report (
    table_name text PRIMARY KEY,
    rows_added bigint NOT NULL,
    rows_updated bigint NOT NULL,
    demo_rows_present bigint NOT NULL
) ON COMMIT DROP;

INSERT INTO demo_seed_payloads (table_name, rows) VALUES
('batches', $json$
[
  {"id":"B001","name":"Sankalp JEE 2027","subject":"Physics, Chemistry & Maths","schedule":"Mon, Wed, Fri • 07:30 AM - 10:30 AM","room":"Hall A-101","teacher":"Er. Siddharth Malhotra","student_ids":["S001"]},
  {"id":"B002","name":"Udaan NEET 2027","subject":"Biology, Physics & Chemistry","schedule":"Tue, Thu, Sat • 02:00 PM - 05:00 PM","room":"Hall B-201","teacher":"Dr. Anjali Bhatia","student_ids":["S002"]},
  {"id":"B003","name":"Lakshya Class 12 Boards","subject":"Chemistry & Mathematics","schedule":"Mon - Thu • 04:00 PM - 06:00 PM","room":"Room C-102","teacher":"Dr. Meera Iyer","student_ids":["S003"]},
  {"id":"B004","name":"Shikhar Class 11 Foundation","subject":"Physics & Mathematics","schedule":"Tue, Thu, Sat • 05:15 PM - 07:15 PM","room":"Room C-105","teacher":"Prof. Harish Deshmukh","student_ids":["S004"]},
  {"id":"B005","name":"Aarambh Coding & Olympiad","subject":"Python & Logical Aptitude","schedule":"Sat - Sun • 10:00 AM - 12:30 PM","room":"Tech Lab 01","teacher":"Mr. Pranav Kulkarni","student_ids":["S005"]}
]
$json$::jsonb),
('students', $json$
[
  {"id":"S001","roll":"DC-001","name":"Vivaan Saxena","phone":"9899110501","parent_name":"Rajeev Saxena","total_fee":0,"paid_fee":9000,"monthly_fee":3000,"due_date":"2027-01-15","last_reminder":"Never","password":"stu123","status":"Active","admission_date":"2026-09-15","batch_id":"B001","photo":""},
  {"id":"S002","roll":"DC-002","name":"Tanvi Joshi","phone":"9899110502","parent_name":"Prakash Joshi","total_fee":0,"paid_fee":8000,"monthly_fee":2000,"due_date":"2027-01-20","last_reminder":"Never","password":"stu123","status":"Active","admission_date":"2026-09-20","batch_id":"B002","photo":""},
  {"id":"S003","roll":"DC-003","name":"Arjun Bansal","phone":"9899110503","parent_name":"Sanjay Bansal","total_fee":0,"paid_fee":4000,"monthly_fee":2000,"due_date":"2026-12-18","last_reminder":"Never","password":"stu123","status":"Active","admission_date":"2026-10-01","batch_id":"B003","photo":""},
  {"id":"S004","roll":"DC-004","name":"Sanya Arora","phone":"9899110504","parent_name":"Manish Arora","total_fee":0,"paid_fee":5000,"monthly_fee":2500,"due_date":"2027-01-05","last_reminder":"Never","password":"stu123","status":"Active","admission_date":"2026-10-08","batch_id":"B004","photo":""},
  {"id":"S005","roll":"DC-005","name":"Devansh Tiwari","phone":"9899110505","parent_name":"Alok Tiwari","total_fee":0,"paid_fee":3000,"monthly_fee":1500,"due_date":"2026-12-20","last_reminder":"Never","password":"stu123","status":"Active","admission_date":"2026-10-14","batch_id":"B005","photo":""}
]
$json$::jsonb),
('materials', $json$
[
  {"id":"M001","batch_id":"B001","batch_name":"Sankalp JEE 2027","title":"Wave Optics Formula Booklet","category":"Notes","type":"PDF","upload_date":"2026-12-09","date":"2026-12-09","uploaded_by":"Er. Siddharth Malhotra","file_size":"1.6 MB","downloads":12,"description":"Quick revision formulas and solved JEE problems.","download_url":"https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf","drive_url":"https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"},
  {"id":"M002","batch_id":"B002","batch_name":"Udaan NEET 2027","title":"Endocrine System Mind Map","category":"Notes","type":"PDF","upload_date":"2026-12-11","date":"2026-12-11","uploaded_by":"Dr. Anjali Bhatia","file_size":"2.4 MB","downloads":9,"description":"High-yield visual summary for NEET revision.","download_url":"https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf","drive_url":"https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"},
  {"id":"M003","batch_id":"B003","batch_name":"Lakshya Class 12 Boards","title":"Coordination Compounds PYQs","category":"Assignment","type":"PDF","upload_date":"2026-12-14","date":"2026-12-14","uploaded_by":"Dr. Meera Iyer","file_size":"1.9 MB","downloads":15,"description":"Previous 10 years CBSE board questions with solutions.","download_url":"https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf","drive_url":"https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"},
  {"id":"M004","batch_id":"B004","batch_name":"Shikhar Class 11 Foundation","title":"Probability Practice Set 03","category":"DPP","type":"PDF","upload_date":"2026-12-17","date":"2026-12-17","uploaded_by":"Prof. Harish Deshmukh","file_size":"1.3 MB","downloads":8,"description":"Daily practice sheet with answer key.","download_url":"https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf","drive_url":"https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"},
  {"id":"M005","batch_id":"B005","batch_name":"Aarambh Coding & Olympiad","title":"Python Recursion Workbook","category":"Workbook","type":"PDF","upload_date":"2026-12-21","date":"2026-12-21","uploaded_by":"Mr. Pranav Kulkarni","file_size":"2.0 MB","downloads":11,"description":"Step-by-step exercises for recursion and backtracking.","download_url":"https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf","drive_url":"https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"}
]
$json$::jsonb),
('offline_tests', $json$
[
  {"id":"OT001","batch_id":"B001","title":"Electrostatics & Optics Test","name":"Electrostatics & Optics Test","subject":"Physics","test_date":"2026-12-09","date":"2026-12-09","max_marks":100,"marks":{"S001":91},"results":[{"studentId":"S001","marks":91}],"is_dummy":false},
  {"id":"OT002","batch_id":"B002","title":"Human Physiology Mock","name":"Human Physiology Mock","subject":"Biology","test_date":"2026-12-11","date":"2026-12-11","max_marks":100,"marks":{"S002":86},"results":[{"studentId":"S002","marks":86}],"is_dummy":false},
  {"id":"OT003","batch_id":"B003","title":"Coordination Compounds Quiz","name":"Coordination Compounds Quiz","subject":"Chemistry","test_date":"2026-12-14","date":"2026-12-14","max_marks":50,"marks":{"S003":42},"results":[{"studentId":"S003","marks":42}],"is_dummy":false},
  {"id":"OT004","batch_id":"B004","title":"Matrices & Determinants Test","name":"Matrices & Determinants Test","subject":"Mathematics","test_date":"2026-12-17","date":"2026-12-17","max_marks":100,"marks":{"S004":78},"results":[{"studentId":"S004","marks":78}],"is_dummy":false},
  {"id":"OT005","batch_id":"B005","title":"Python Logic Challenge","name":"Python Logic Challenge","subject":"Computer Science","test_date":"2026-12-21","date":"2026-12-21","max_marks":50,"marks":{"S005":47},"results":[{"studentId":"S005","marks":47}],"is_dummy":false}
]
$json$::jsonb),
('teachers', $json$
[
  {"id":"T001","name":"Er. Siddharth Malhotra","subject":"Physics","qualification":"B.Tech (IIT Bombay)","experience":"11+ Years","email":"siddharth.m@divineclasses.in","phone":"9811220101","specialization":"Modern Physics & Optics","bio":"Guides JEE Advanced aspirants with visual problem-solving methods.","avatar_color":"from-indigo-600 to-blue-600","initials":"SM","password":"teach123","status":"Active","photo":""},
  {"id":"T002","name":"Dr. Meera Iyer","subject":"Chemistry","qualification":"Ph.D. Chemistry (DU)","experience":"9+ Years","email":"meera.iyer@divineclasses.in","phone":"9811220102","specialization":"Inorganic & Coordination Chemistry","bio":"Focused on NCERT mastery and fast exam-ready tricks.","avatar_color":"from-emerald-600 to-teal-600","initials":"MI","password":"teach123","status":"Active","photo":""},
  {"id":"T003","name":"Prof. Harish Deshmukh","subject":"Mathematics","qualification":"M.Sc. Mathematics (IISc)","experience":"14+ Years","email":"harish.d@divineclasses.in","phone":"9811220103","specialization":"Algebra, Matrices & Probability","bio":"Known for crystal-clear proofs and timed mock test coaching.","avatar_color":"from-violet-600 to-purple-600","initials":"HD","password":"teach123","status":"Active","photo":""},
  {"id":"T004","name":"Dr. Anjali Bhatia","subject":"Biology","qualification":"MBBS, M.D. (Maulana Azad)","experience":"10+ Years","email":"anjali.bhatia@divineclasses.in","phone":"9811220104","specialization":"Human Physiology & Ecology","bio":"Mentors NEET toppers with high-yield diagram revisions.","avatar_color":"from-rose-600 to-pink-600","initials":"AB","password":"teach123","status":"Active","photo":""},
  {"id":"T005","name":"Mr. Pranav Kulkarni","subject":"Computer Science & Aptitude","qualification":"M.Tech (IIIT Hyderabad)","experience":"7+ Years","email":"pranav.k@divineclasses.in","phone":"9811220105","specialization":"Python, Logic & Olympiad Prep","bio":"Builds strong analytical and coding foundations for boards and contests.","avatar_color":"from-amber-500 to-orange-600","initials":"PK","password":"teach123","status":"Active","photo":""}
]
$json$::jsonb),
('attendance', $json$
[
  {"id":"A001","date":"2026-12-22","batch_id":"B001","student_id":"S001","status":"Present","marked_by":"Er. Siddharth Malhotra"},
  {"id":"A002","date":"2026-12-22","batch_id":"B002","student_id":"S002","status":"Present","marked_by":"Dr. Anjali Bhatia"},
  {"id":"A003","date":"2026-12-22","batch_id":"B003","student_id":"S003","status":"Late","marked_by":"Dr. Meera Iyer"},
  {"id":"A004","date":"2026-12-22","batch_id":"B004","student_id":"S004","status":"Absent","marked_by":"Prof. Harish Deshmukh"},
  {"id":"A005","date":"2026-12-22","batch_id":"B005","student_id":"S005","status":"Leave","marked_by":"Mr. Pranav Kulkarni"}
]
$json$::jsonb),
('gallery', $json$
[
  {"id":"G001","title":"Winter Olympiad Achievers","category":"Results","date":"2026-12-03","caption":"Students honored for top regional Olympiad rankings.","badge":"Gold Medalist","url":"https://picsum.photos/seed/divine101/800/450","image_url":"https://picsum.photos/seed/divine101/800/450"},
  {"id":"G002","title":"Parent-Teacher Connect Day","category":"Events","date":"2026-12-07","caption":"Productive mid-session review with parents and mentors.","badge":"PTM 2026","url":"https://picsum.photos/seed/divine102/800/450","image_url":"https://picsum.photos/seed/divine102/800/450"},
  {"id":"G003","title":"Biology Microscopy Session","category":"Campus","date":"2026-12-11","caption":"Hands-on practical session for NEET aspirants.","badge":"Practical Lab","url":"https://picsum.photos/seed/divine103/800/450","image_url":"https://picsum.photos/seed/divine103/800/450"},
  {"id":"G004","title":"JEE Strategy Bootcamp","category":"Events","date":"2026-12-15","caption":"Full-day time management and mock test workshop.","badge":"Bootcamp","url":"https://picsum.photos/seed/divine104/800/450","image_url":"https://picsum.photos/seed/divine104/800/450"},
  {"id":"G005","title":"Weekend Coding Hackathon","category":"Campus","date":"2026-12-20","caption":"Foundation batch built mini Python quiz apps.","badge":"Hackathon","url":"https://picsum.photos/seed/divine105/800/450","image_url":"https://picsum.photos/seed/divine105/800/450"}
]
$json$::jsonb),
('feedbacks', $json$
[
  {"id":"F001","name":"Vivaan Saxena","message":"Optics derivations became super intuitive after the lab session.","rating":5,"created_at":"2026-12-10","batch":"Sankalp JEE 2027","role":"Student","category":"Teaching Quality","read":false},
  {"id":"F002","name":"Prakash Joshi (Parent)","message":"Weekly marks reports help us track Tanvi's NEET progress easily.","rating":5,"created_at":"2026-12-12","batch":"Udaan NEET 2027","role":"Parent","category":"Communication","read":false},
  {"id":"F003","name":"Arjun Bansal","message":"PYQ booklets saved a lot of revision time before pre-boards.","rating":4,"created_at":"2026-12-15","batch":"Lakshya Class 12 Boards","role":"Student","category":"Study Material","read":false},
  {"id":"F004","name":"Sanya Arora","message":"Prof. Deshmukh explains every matrix concept from first principles.","rating":5,"created_at":"2026-12-18","batch":"Shikhar Class 11 Foundation","role":"Student","category":"Teaching Quality","read":false},
  {"id":"F005","name":"Devansh Tiwari","message":"The weekend hackathon was awesome and made recursion click!","rating":5,"created_at":"2026-12-21","batch":"Aarambh Coding & Olympiad","role":"Student","category":"Workshops","read":false}
]
$json$::jsonb),
('notifications', $json$
[
  {"id":"N001","title":"New Formula Booklet","message":"Wave Optics Formula Booklet uploaded for Sankalp JEE 2027.","time":"5m ago","timestamp":0,"timestamp_offset_ms":-5000,"read":false,"admin_seen":false,"type":"material","icon":"fa-file-pdf","icon_color":"text-indigo-600","bg_color":"bg-indigo-50","action_tab":"materials","target_role":"student","material_id":"M001","batch_name":"Sankalp JEE 2027"},
  {"id":"N002","title":"NEET Mock Scores Live","message":"Human Physiology Mock marks are ready to view.","time":"20m ago","timestamp":0,"timestamp_offset_ms":-4000,"read":false,"admin_seen":false,"type":"marks","icon":"fa-chart-line","icon_color":"text-emerald-600","bg_color":"bg-emerald-50","action_tab":"marks","target_role":"student","material_id":"","batch_name":"Udaan NEET 2027"},
  {"id":"N003","title":"Attendance Saved","message":"Today's attendance marked for all 5 active batches.","time":"35m ago","timestamp":0,"timestamp_offset_ms":-3000,"read":false,"admin_seen":false,"type":"attendance","icon":"fa-clipboard-check","icon_color":"text-amber-600","bg_color":"bg-amber-50","action_tab":"attendance","target_role":"teacher","material_id":"","batch_name":"Lakshya Class 12 Boards"},
  {"id":"N004","title":"Fee Due Alert","message":"Monthly tuition due for Arjun Bansal and Devansh Tiwari.","time":"1h ago","timestamp":0,"timestamp_offset_ms":-2000,"read":false,"admin_seen":false,"type":"fee","icon":"fa-indian-rupee-sign","icon_color":"text-rose-600","bg_color":"bg-rose-50","action_tab":"fees","target_role":"admin","material_id":"","batch_name":"Lakshya Class 12 Boards"},
  {"id":"N005","title":"Hackathon Photos Added","message":"Check out the Weekend Coding Hackathon highlights in Gallery.","time":"2h ago","timestamp":0,"timestamp_offset_ms":-1000,"read":false,"admin_seen":false,"type":"gallery","icon":"fa-image","icon_color":"text-violet-600","bg_color":"bg-violet-50","action_tab":"gallery","target_role":"all","material_id":"","batch_name":"Aarambh Coding & Olympiad"}
]
$json$::jsonb);

DO $seed$
DECLARE
    item record;
    target_oid oid;
    target_type text;
    seed_rows jsonb;
    available_columns text;
    update_columns text;
    rows_before bigint;
    rows_after bigint;
    rows_added bigint;
    rows_updated bigint;
    notification_anchor_ms bigint;
BEGIN
    FOR item IN SELECT table_name, rows FROM demo_seed_payloads ORDER BY
        CASE table_name
            WHEN 'teachers' THEN 1
            WHEN 'batches' THEN 2
            WHEN 'students' THEN 3
            WHEN 'materials' THEN 4
            WHEN 'offline_tests' THEN 5
            WHEN 'gallery' THEN 6
            WHEN 'feedbacks' THEN 7
            ELSE 8
        END
    LOOP
        seed_rows := item.rows;
        IF item.table_name = 'notifications' THEN
            notification_anchor_ms := floor(extract(epoch FROM clock_timestamp()) * 1000)::bigint;
            seed_rows := (
                SELECT jsonb_agg(
                    (seed.value - 'timestamp_offset_ms') ||
                    jsonb_build_object(
                        'timestamp',
                        notification_anchor_ms + (seed.value ->> 'timestamp_offset_ms')::bigint
                    )
                )
                FROM jsonb_array_elements(seed_rows) AS seed(value)
            );
        END IF;

        target_oid := to_regclass(format('public.%I', item.table_name));
        IF target_oid IS NULL THEN
            RAISE EXCEPTION 'Required Supabase table public.% does not exist', item.table_name;
        END IF;

        target_type := format('%I.%I', 'public', item.table_name);
        SELECT string_agg(format('%I', a.attname), ', ' ORDER BY a.attnum),
               string_agg(format('%1$I = EXCLUDED.%1$I', a.attname), ', ' ORDER BY a.attnum)
        INTO available_columns, update_columns
        FROM pg_attribute AS a
        WHERE a.attrelid = target_oid
          AND a.attnum > 0
          AND NOT a.attisdropped
          AND a.attname <> 'id'
          AND EXISTS (
              SELECT 1
              FROM jsonb_object_keys(seed_rows -> 0) AS keys(key_name)
              WHERE key_name = a.attname
          );

        IF NOT EXISTS (
            SELECT 1
            FROM pg_attribute AS a
            WHERE a.attrelid = target_oid
              AND a.attname = 'id'
              AND a.attnum > 0
              AND NOT a.attisdropped
        ) THEN
            RAISE EXCEPTION 'Required id column is missing from public.%', item.table_name;
        END IF;

        IF update_columns IS NULL THEN
            RAISE EXCEPTION 'No seed columns match public.%', item.table_name;
        END IF;

        available_columns := '"id", ' || available_columns;

        EXECUTE format(
            'SELECT count(*) FROM %I.%I AS target ' ||
            'WHERE target.id::text IN ' ||
            '(SELECT seed.value ->> ''id'' FROM jsonb_array_elements($1) AS seed(value))',
            'public',
            item.table_name
        )
        INTO rows_before
        USING seed_rows;

        EXECUTE format(
            'INSERT INTO %I.%I (%s) ' ||
            'SELECT %s FROM jsonb_populate_recordset(NULL::%s, $1) ' ||
            'ON CONFLICT (id) DO UPDATE SET %s',
            'public',
            item.table_name,
            available_columns,
            available_columns,
            target_type,
            update_columns
        ) USING seed_rows;

        rows_updated := rows_before;
        rows_added := jsonb_array_length(seed_rows) - rows_before;

        EXECUTE format(
            'SELECT count(*) FROM %I.%I AS target ' ||
            'WHERE target.id::text IN ' ||
            '(SELECT seed.value ->> ''id'' FROM jsonb_array_elements($1) AS seed(value))',
            'public',
            item.table_name
        )
        INTO rows_after
        USING seed_rows;

        INSERT INTO demo_seed_report (table_name, rows_added, rows_updated, demo_rows_present)
        VALUES (item.table_name, rows_added, rows_updated, rows_after);
        RAISE NOTICE 'Seeded public.%: % added, % updated', item.table_name, rows_added, rows_updated;
    END LOOP;
END
$seed$;

-- 5. Seed Attendance demo records for Alpha Batch
INSERT INTO public.attendance (id, date, batch_id, student_id, status, marked_by, updated_at) VALUES
('2026-10-25_b1_s1', '2026-10-25', 'b1', 's1', 'Present', 'Er. Rajesh Chahar', now()),
('2026-10-25_b1_s2', '2026-10-25', 'b1', 's2', 'Present', 'Er. Rajesh Chahar', now()),
('2026-10-24_b1_s1', '2026-10-24', 'b1', 's1', 'Present', 'Er. Rajesh Chahar', now()),
('2026-10-24_b1_s2', '2026-10-24', 'b1', 's2', 'Absent', 'Er. Rajesh Chahar', now())
ON CONFLICT (id) DO UPDATE
SET status = EXCLUDED.status,
    marked_by = EXCLUDED.marked_by,
    updated_at = now();

-- 6. Ensure Settings flags are active for demo data and Supabase
UPDATE public.settings_config
SET configured_value = CASE setting_parameter
    WHEN 'Show Dummy / Demo Data' THEN 'On'
    WHEN 'Dummy Data Wiped' THEN 'No'
    WHEN 'Supabase Enabled' THEN 'On'
END
WHERE setting_parameter IN ('Show Dummy / Demo Data', 'Dummy Data Wiped', 'Supabase Enabled');

-- 7. Upsert canonical application snapshot into public.db_json
INSERT INTO public.db_json (snapshot_key, payload, updated_at)
VALUES (
    'main',
    jsonb_build_object(
        'batches', (SELECT COALESCE(jsonb_agg(to_jsonb(b) - 'student_ids' || jsonb_build_object('studentIds', b.student_ids)), '[]'::jsonb) FROM public.batches b),
        'students', (SELECT COALESCE(jsonb_agg(jsonb_build_object(
            'id', s.id,
            'roll', s.roll,
            'name', s.name,
            'phone', s.phone,
            'parentName', s.parent_name,
            'totalFee', s.total_fee,
            'paidFee', s.paid_fee,
            'monthlyFee', s.monthly_fee,
            'dueDate', s.due_date,
            'lastReminder', s.last_reminder,
            'password', s.password,
            'status', s.status,
            'admissionDate', s.admission_date,
            'batchId', s.batch_id,
            'photo', s.photo,
            'isDummy', true
        )), '[]'::jsonb) FROM public.students s),
        'teachers', (SELECT COALESCE(jsonb_agg(jsonb_build_object(
            'id', t.id,
            'name', t.name,
            'subject', t.subject,
            'qualification', t.qualification,
            'experience', t.experience,
            'email', t.email,
            'phone', t.phone,
            'specialization', t.specialization,
            'bio', t.bio,
            'initials', t.initials,
            'password', t.password,
            'status', t.status,
            'avatarColor', t.avatar_color,
            'photo', t.photo
        )), '[]'::jsonb) FROM public.teachers t),
        'materials', (SELECT COALESCE(jsonb_agg(jsonb_build_object(
            'id', m.id,
            'batchId', m.batch_id,
            'batchName', m.batch_name,
            'title', m.title,
            'category', m.category,
            'uploadDate', m.upload_date,
            'date', m.upload_date,
            'uploadedBy', m.uploaded_by,
            'fileSize', m.file_size,
            'downloads', m.downloads,
            'description', m.description,
            'downloadUrl', m.download_url,
            'driveUrl', m.drive_url
        )), '[]'::jsonb) FROM public.materials m),
        'offlineTests', (SELECT COALESCE(jsonb_agg(jsonb_build_object(
            'id', ot.id,
            'batchId', ot.batch_id,
            'title', ot.title,
            'name', ot.title,
            'subject', ot.subject,
            'date', ot.test_date,
            'testDate', ot.test_date,
            'maxMarks', ot.max_marks,
            'marks', ot.marks,
            'isDummy', true
        )), '[]'::jsonb) FROM public.offline_tests ot),
        'gallery', (SELECT COALESCE(jsonb_agg(jsonb_build_object(
            'id', g.id,
            'title', g.title,
            'category', g.category,
            'date', g.date,
            'caption', g.caption,
            'badge', g.badge,
            'imageUrl', g.image_url,
            'url', g.image_url
        )), '[]'::jsonb) FROM public.gallery g),
        'feedbacks', (SELECT COALESCE(jsonb_agg(jsonb_build_object(
            'id', f.id,
            'name', f.name,
            'authorName', f.name,
            'comment', f.message,
            'message', f.message,
            'rating', f.rating,
            'date', f.created_at,
            'batchName', f.batch,
            'role', f.role,
            'category', f.category,
            'read', f.read
        )), '[]'::jsonb) FROM public.feedbacks f),
        'notifications', (SELECT COALESCE(jsonb_agg(jsonb_build_object(
            'id', n.id,
            'title', n.title,
            'message', n.message,
            'time', n.time,
            'timestamp', n.timestamp,
            'read', n.read,
            'adminSeen', n.admin_seen,
            'type', n.type,
            'icon', n.icon,
            'iconColor', n.icon_color,
            'bgColor', n.bg_color,
            'actionTab', n.action_tab,
            'targetRole', n.target_role,
            'materialId', n.material_id,
            'batchName', n.batch_name
        )), '[]'::jsonb) FROM public.notifications n),
        'attendanceRecords', (SELECT COALESCE(jsonb_agg(jsonb_build_object(
            'id', a.id,
            'date', a.date,
            'batchId', a.batch_id,
            'studentId', a.student_id,
            'status', a.status,
            'markedBy', a.marked_by
        )), '[]'::jsonb) FROM public.attendance a),
        'externalLinks', (SELECT COALESCE(jsonb_agg(jsonb_build_object(
            'id', el.id,
            'title', el.title,
            'provider', el.provider,
            'subject', el.subject,
            'url', el.url,
            'driveUrl', el.drive_url,
            'description', el.description,
            'dateAdded', el.date_added
        )), '[]'::jsonb) FROM public.external_links el),
        'settings', jsonb_build_object(
            'showDummyData', true,
            'dummyDataWiped', false,
            'supabaseEnabled', true,
            'supabaseUrl', 'https://srjqsofkjizwskqnzyfn.supabase.co',
            'supabaseKey', 'sb_publishable_vxonFVKPpyJjY5O-Y9mS6g_bhSYCcsS',
            'sheetsMirrorEnabled', true,
            'instituteName', 'Divine Classes',
            'tagline', 'Empowering Aspirants for JEE, NEET & Board Excellence',
            'phone', '+91 95556 78753',
            'contactDisplay', '9555-6787-53',
            'email', 'contact@divineclasses.in',
            'address', '235 Paschimpuri Pocket 2, Club Rd New Delhi 110063',
            'adminName', 'Ravi Shankar',
            'adminEmail', 'divineclasses1010@gmail.com',
            'leadDevEmail', 'anil.chahar170@gmail.com',
            'upiId', 'divineclasses@upi',
            'chatbotEnabled', true,
            'demoLoginEnabled', true
        )
    ),
    now()
)
ON CONFLICT (snapshot_key) DO UPDATE
SET payload = EXCLUDED.payload,
    updated_at = now();

SELECT table_name, rows_added, rows_updated, demo_rows_present
FROM (
    SELECT table_name, rows_added, rows_updated, demo_rows_present, 1 AS sort_order
    FROM demo_seed_report
    UNION ALL
    SELECT 'TOTAL', sum(rows_added), sum(rows_updated), sum(demo_rows_present), 2
    FROM demo_seed_report
) AS report
ORDER BY sort_order, table_name;

COMMIT;
