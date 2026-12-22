/**
 * Demo seed records and seed visibility helpers.
 * Kept separate from Code.js so sample data can be maintained independently.
 */

/**
 * Seed dataset for Divine Classes
 */
function getDefaultSeedData() {
  const data = {
    batches: [
      {
        id: 'B001',
        name: 'Sankalp JEE 2027',
        subject: 'Physics, Chemistry & Maths',
        schedule: 'Mon, Wed, Fri • 07:30 AM - 10:30 AM',
        room: 'Hall A-101',
        teacher: 'Er. Siddharth Malhotra',
        teacherId: 'T001',
        teacherEmail: 'siddharth.m@divineclasses.in',
        studentIds: ['S001']
      },
      {
        id: 'B002',
        name: 'Udaan NEET 2027',
        subject: 'Biology, Physics & Chemistry',
        schedule: 'Tue, Thu, Sat • 02:00 PM - 05:00 PM',
        room: 'Hall B-201',
        teacher: 'Dr. Anjali Bhatia',
        teacherId: 'T004',
        teacherEmail: 'anjali.bhatia@divineclasses.in',
        studentIds: ['S002']
      },
      {
        id: 'B003',
        name: 'Lakshya Class 12 Boards',
        subject: 'Chemistry & Mathematics',
        schedule: 'Mon - Thu • 04:00 PM - 06:00 PM',
        room: 'Room C-102',
        teacher: 'Dr. Meera Iyer',
        teacherId: 'T002',
        teacherEmail: 'meera.iyer@divineclasses.in',
        studentIds: ['S003']
      },
      {
        id: 'B004',
        name: 'Shikhar Class 11 Foundation',
        subject: 'Physics & Mathematics',
        schedule: 'Tue, Thu, Sat • 05:15 PM - 07:15 PM',
        room: 'Room C-105',
        teacher: 'Prof. Harish Deshmukh',
        teacherId: 'T003',
        teacherEmail: 'harish.d@divineclasses.in',
        studentIds: ['S004']
      },
      {
        id: 'B005',
        name: 'Aarambh Coding & Olympiad',
        subject: 'Python & Logical Aptitude',
        schedule: 'Sat - Sun • 10:00 AM - 12:30 PM',
        room: 'Tech Lab 01',
        teacher: 'Mr. Pranav Kulkarni',
        teacherId: 'T005',
        teacherEmail: 'pranav.k@divineclasses.in',
        studentIds: ['S005']
      }
    ],
    students: [
      { id: 'S001', roll: 'DC-001', name: 'Vivaan Saxena', phone: '9899110501', parentName: 'Rajeev Saxena', totalFee: 0, paidFee: 9000, monthlyFee: 3000, dueDate: '2027-01-15', lastReminder: 'Never', password: 'stu123', status: 'Active', admissionDate: '2026-09-15', batchId: 'B001', photo: '' },
      { id: 'S002', roll: 'DC-002', name: 'Tanvi Joshi', phone: '9899110502', parentName: 'Prakash Joshi', totalFee: 0, paidFee: 8000, monthlyFee: 2000, dueDate: '2027-01-20', lastReminder: 'Never', password: 'stu123', status: 'Active', admissionDate: '2026-09-20', batchId: 'B002', photo: '' },
      { id: 'S003', roll: 'DC-003', name: 'Arjun Bansal', phone: '9899110503', parentName: 'Sanjay Bansal', totalFee: 0, paidFee: 4000, monthlyFee: 2000, dueDate: '2026-12-18', lastReminder: 'Never', password: 'stu123', status: 'Active', admissionDate: '2026-10-01', batchId: 'B003', photo: '' },
      { id: 'S004', roll: 'DC-004', name: 'Sanya Arora', phone: '9899110504', parentName: 'Manish Arora', totalFee: 0, paidFee: 5000, monthlyFee: 2500, dueDate: '2027-01-05', lastReminder: 'Never', password: 'stu123', status: 'Active', admissionDate: '2026-10-08', batchId: 'B004', photo: '' },
      { id: 'S005', roll: 'DC-005', name: 'Devansh Tiwari', phone: '9899110505', parentName: 'Alok Tiwari', totalFee: 0, paidFee: 3000, monthlyFee: 1500, dueDate: '2026-12-20', lastReminder: 'Never', password: 'stu123', status: 'Active', admissionDate: '2026-10-14', batchId: 'B005', photo: '' }
    ],
    materials: [
      { id: 'M001', batchId: 'B001', batchName: 'Sankalp JEE 2027', title: 'Wave Optics Formula Booklet', subject: 'Physics', category: 'Notes', type: 'PDF', uploadDate: '2026-12-09', date: '2026-12-09', uploadedBy: 'Er. Siddharth Malhotra', fileSize: '1.6 MB', downloads: 12, description: 'Quick revision formulas and solved JEE problems.', downloadUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', driveUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
      { id: 'M002', batchId: 'B002', batchName: 'Udaan NEET 2027', title: 'Endocrine System Mind Map', subject: 'Biology', category: 'Notes', type: 'PDF', uploadDate: '2026-12-11', date: '2026-12-11', uploadedBy: 'Dr. Anjali Bhatia', fileSize: '2.4 MB', downloads: 9, description: 'High-yield visual summary for NEET revision.', downloadUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', driveUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
      { id: 'M003', batchId: 'B003', batchName: 'Lakshya Class 12 Boards', title: 'Coordination Compounds PYQs', subject: 'Chemistry', category: 'Assignment', type: 'PDF', uploadDate: '2026-12-14', date: '2026-12-14', uploadedBy: 'Dr. Meera Iyer', fileSize: '1.9 MB', downloads: 15, description: 'Previous 10 years CBSE board questions with solutions.', downloadUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', driveUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
      { id: 'M004', batchId: 'B004', batchName: 'Shikhar Class 11 Foundation', title: 'Probability Practice Set 03', subject: 'Mathematics', category: 'DPP', type: 'PDF', uploadDate: '2026-12-17', date: '2026-12-17', uploadedBy: 'Prof. Harish Deshmukh', fileSize: '1.3 MB', downloads: 8, description: 'Daily practice sheet with answer key.', downloadUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', driveUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
      { id: 'M005', batchId: 'B005', batchName: 'Aarambh Coding & Olympiad', title: 'Python Recursion Workbook', subject: 'Computer Science', category: 'Workbook', type: 'PDF', uploadDate: '2026-12-21', date: '2026-12-21', uploadedBy: 'Mr. Pranav Kulkarni', fileSize: '2.0 MB', downloads: 11, description: 'Step-by-step exercises for recursion and backtracking.', downloadUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', driveUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' }
    ],
    offlineTests: [
      { id: 'OT001', batchId: 'B001', title: 'Electrostatics & Optics Test', name: 'Electrostatics & Optics Test', subject: 'Physics', date: '2026-12-09', maxMarks: 100, marks: { 'S001': 91 } },
      { id: 'OT002', batchId: 'B002', title: 'Human Physiology Mock', name: 'Human Physiology Mock', subject: 'Biology', date: '2026-12-11', maxMarks: 100, marks: { 'S002': 86 } },
      { id: 'OT003', batchId: 'B003', title: 'Coordination Compounds Quiz', name: 'Coordination Compounds Quiz', subject: 'Chemistry', date: '2026-12-14', maxMarks: 50, marks: { 'S003': 42 } },
      { id: 'OT004', batchId: 'B004', title: 'Matrices & Determinants Test', name: 'Matrices & Determinants Test', subject: 'Mathematics', date: '2026-12-17', maxMarks: 100, marks: { 'S004': 78 } },
      { id: 'OT005', batchId: 'B005', title: 'Python Logic Challenge', name: 'Python Logic Challenge', subject: 'Computer Science', date: '2026-12-21', maxMarks: 50, marks: { 'S005': 47 } }
    ],
    teachers: [
      { id: 'T001', name: 'Er. Siddharth Malhotra', subject: 'Physics', qualification: 'B.Tech (IIT Bombay)', experience: '11+ Years', email: 'siddharth.m@divineclasses.in', phone: '9811220101', specialization: 'Modern Physics & Optics', bio: 'Guides JEE Advanced aspirants with visual problem-solving methods.', avatarColor: 'from-indigo-600 to-blue-600', initials: 'SM', password: 'teach123', status: 'Active', photo: '' },
      { id: 'T002', name: 'Dr. Meera Iyer', subject: 'Chemistry', qualification: 'Ph.D. Chemistry (DU)', experience: '9+ Years', email: 'meera.iyer@divineclasses.in', phone: '9811220102', specialization: 'Inorganic & Coordination Chemistry', bio: 'Focused on NCERT mastery and fast exam-ready tricks.', avatarColor: 'from-emerald-600 to-teal-600', initials: 'MI', password: 'teach123', status: 'Active', photo: '' },
      { id: 'T003', name: 'Prof. Harish Deshmukh', subject: 'Mathematics', qualification: 'M.Sc. Mathematics (IISc)', experience: '14+ Years', email: 'harish.d@divineclasses.in', phone: '9811220103', specialization: 'Algebra, Matrices & Probability', bio: 'Known for crystal-clear proofs and timed mock test coaching.', avatarColor: 'from-violet-600 to-purple-600', initials: 'HD', password: 'teach123', status: 'Active', photo: '' },
      { id: 'T004', name: 'Dr. Anjali Bhatia', subject: 'Biology', qualification: 'MBBS, M.D. (Maulana Azad)', experience: '10+ Years', email: 'anjali.bhatia@divineclasses.in', phone: '9811220104', specialization: 'Human Physiology & Ecology', bio: 'Mentors NEET toppers with high-yield diagram revisions.', avatarColor: 'from-rose-600 to-pink-600', initials: 'AB', password: 'teach123', status: 'Active', photo: '' },
      { id: 'T005', name: 'Mr. Pranav Kulkarni', subject: 'Computer Science & Aptitude', qualification: 'M.Tech (IIIT Hyderabad)', experience: '7+ Years', email: 'pranav.k@divineclasses.in', phone: '9811220105', specialization: 'Python, Logic & Olympiad Prep', bio: 'Builds strong analytical and coding foundations for boards and contests.', avatarColor: 'from-amber-500 to-orange-600', initials: 'PK', password: 'teach123', status: 'Active', photo: '' }
    ],
    gallery: [
      { id: 'G001', title: 'Winter Olympiad Achievers', category: 'Results', date: '2026-12-03', caption: 'Students honored for top regional Olympiad rankings.', badge: 'Gold Medalist', imageUrl: 'https://picsum.photos/seed/divine101/800/450' },
      { id: 'G002', title: 'Parent-Teacher Connect Day', category: 'Events', date: '2026-12-07', caption: 'Productive mid-session review with parents and mentors.', badge: 'PTM 2026', imageUrl: 'https://picsum.photos/seed/divine102/800/450' },
      { id: 'G003', title: 'Biology Microscopy Session', category: 'Campus', date: '2026-12-11', caption: 'Hands-on practical session for NEET aspirants.', badge: 'Practical Lab', imageUrl: 'https://picsum.photos/seed/divine103/800/450' },
      { id: 'G004', title: 'JEE Strategy Bootcamp', category: 'Events', date: '2026-12-15', caption: 'Full-day time management and mock test workshop.', badge: 'Bootcamp', imageUrl: 'https://picsum.photos/seed/divine104/800/450' },
      { id: 'G005', title: 'Weekend Coding Hackathon', category: 'Campus', date: '2026-12-20', caption: 'Foundation batch built mini Python quiz apps.', badge: 'Hackathon', imageUrl: 'https://picsum.photos/seed/divine105/800/450' }
    ],
    externalLinks: [
      {
        id: 'l1',
        title: 'DIKSHA / NCERT Official Portal - Free e-Textbooks (Class 1-12)',
        provider: 'NCERT & Ministry of Education',
        subject: 'Physics, Chemistry, Maths, Biology',
        url: 'https://diksha.gov.in/',
        driveUrl: '',
        description: 'Official national digital repository with authentic chapter-by-chapter NCERT books, exemplars, and interactive study modules.',
        dateAdded: '',
        icon: 'fa-book-open',
        color: 'bg-blue-600'
      },
      {
        id: 'l2',
        title: 'National Digital Library of India (NDLI)',
        provider: 'Ministry of Education & IIT Kharagpur',
        subject: 'JEE / NEET / Olympiad',
        url: 'https://www.ndl.gov.in/',
        driveUrl: '',
        description: 'Vast repository of video lectures, solved past question archives, and academic monographs.',
        dateAdded: '',
        icon: 'fa-building-columns',
        color: 'bg-slate-600'
      },
      {
        id: 'l3',
        title: 'Khan Academy India - Concept Mastery Modules',
        provider: 'Khan Academy',
        subject: 'Foundation Science & Calculus',
        url: 'https://www.khanacademy.org/',
        driveUrl: '',
        description: 'Bite-sized visual lessons, step-by-step calculus proofs, and interactive diagnostic quizzes.',
        dateAdded: '',
        icon: 'fa-circle-play',
        color: 'bg-emerald-600'
      },
      {
        id: 'l4',
        title: 'PhET Interactive STEM Laboratory Simulations',
        provider: 'University of Colorado Boulder',
        subject: 'Physics & Chemistry Labs',
        url: 'https://phet.colorado.edu/',
        driveUrl: '',
        description: 'Experiment with electrical circuits, wave interference, photo-electric effect, and chemical titrations virtually.',
        dateAdded: '',
        icon: 'fa-flask',
        color: 'bg-slate-600'
      },
      {
        id: 'l5',
        title: 'CBSE Official Examination Portal - Syllabus & Question Banks',
        provider: 'CBSE Board',
        subject: 'Class 10th & 12th Board Exams',
        url: 'https://www.cbse.gov.in/',
        driveUrl: '',
        description: 'Official latest board examination blue-prints, competency-focused question banks, curriculum circulars, and answer rubrics.',
        dateAdded: '',
        icon: 'fa-file-lines',
        color: 'bg-purple-600'
      }
    ],
    feedbacks: [
      { id: 'F001', authorName: 'Vivaan Saxena', role: 'Student', batchName: 'Sankalp JEE 2027', category: 'Teaching Quality', rating: 5, date: '2026-12-10', comment: 'Optics derivations became super intuitive after the lab session.' },
      { id: 'F002', authorName: 'Prakash Joshi (Parent)', role: 'Parent', batchName: 'Udaan NEET 2027', category: 'Communication', rating: 5, date: '2026-12-12', comment: 'Weekly marks reports help us track Tanvi’s NEET progress easily.' },
      { id: 'F003', authorName: 'Arjun Bansal', role: 'Student', batchName: 'Lakshya Class 12 Boards', category: 'Study Material', rating: 4, date: '2026-12-15', comment: 'PYQ booklets saved a lot of revision time before pre-boards.' },
      { id: 'F004', authorName: 'Sanya Arora', role: 'Student', batchName: 'Shikhar Class 11 Foundation', category: 'Teaching Quality', rating: 5, date: '2026-12-18', comment: 'Prof. Deshmukh explains every matrix concept from first principles.' },
      { id: 'F005', authorName: 'Devansh Tiwari', role: 'Student', batchName: 'Aarambh Coding & Olympiad', category: 'Workshops', rating: 5, date: '2026-12-21', comment: 'The weekend hackathon was awesome and made recursion click!' }
    ],
    notifications: [
      { id: 'N001', title: 'New Formula Booklet', message: 'Wave Optics Formula Booklet uploaded for Sankalp JEE 2027.', time: '5m ago', timestamp: Date.now() - 5000, read: false, targetRole: 'student', actionTab: 'materials', materialId: 'M001', batchName: 'Sankalp JEE 2027' },
      { id: 'N002', title: 'NEET Mock Scores Live', message: 'Human Physiology Mock marks are ready to view.', time: '20m ago', timestamp: Date.now() - 4000, read: false, targetRole: 'student', actionTab: 'marks', batchName: 'Udaan NEET 2027' },
      { id: 'N003', title: 'Attendance Saved', message: 'Today’s attendance marked for all 5 active batches.', time: '35m ago', timestamp: Date.now() - 3000, read: false, targetRole: 'teacher', actionTab: 'attendance', batchName: 'Lakshya Class 12 Boards' },
      { id: 'N004', title: 'Fee Due Alert', message: 'Monthly tuition due for Arjun Bansal and Devansh Tiwari.', time: '1h ago', timestamp: Date.now() - 2000, read: false, targetRole: 'admin', actionTab: 'fees', batchName: 'Lakshya Class 12 Boards' },
      { id: 'N005', title: 'Hackathon Photos Added', message: 'Check out the Weekend Coding Hackathon highlights in Gallery.', time: '2h ago', timestamp: Date.now() - 1000, read: false, targetRole: 'all', actionTab: 'gallery', batchName: 'Aarambh Coding & Olympiad' }
    ],
    settings: {
      instituteName: 'Divine Classes',
      tagline: 'Empowering Aspirants for JEE, NEET & Board Excellence',
      phone: '+91 95556 78753',
      contactDisplay: '9555-6787-53',
      email: 'contact@divineclasses.in',
      address: '235 Paschimpuri Pocket 2, Club Rd New Delhi 110063',
      upiId: 'divineclasses@upi',
      facebookUrl: 'https://www.facebook.com/edivineclasses/?_rdr',
      instagramUrl: 'https://www.instagram.com/divineclasses_paschimpuri?utm_source=qr&dlrf=enk4MXRodTU3YTdq',
      youtubeUrl: 'https://www.youtube.com/@chemcrush?si=VyfGmd_WwqQiU7j8',
      adminName: 'Ravi Shankar',
      adminPassword: 'admin123',
      adminEmail: 'divineclasses1010@gmail.com',
      leadDevEmail: 'anil.chahar170@gmail.com',
      leadDevPassword: 'Anil@1310',
      showRequirementLabels: false,
      chatbotEnabled: false,
      demoLoginEnabled: false,
      allowAdminFeedbackDelete: false,
      allowAdminLinkDelete: false,
      showDummyData: true,
      dummyDataWiped: false,
      sheetsMirrorEnabled: true,
      themeToggleRoles: { admin: true, teacher: true, student: true },
      themeMenuButtonRoles: { admin: true, teacher: true, student: true },
      guideButtonRoles: { admin: true, teacher: true, student: true },
      roleModuleAccess: {},
      supabaseEnabled: true,
      supabaseUrl: 'https://srjqsofkjizwskqnzyfn.supabase.co',
      supabaseKey: 'sb_publishable_vxonFVKPpyJjY5O-Y9mS6g_bhSYCcsS'
    }
  };

  // Canonical seed dataset contains exactly 5 standardized records per table.
  // externalLinks and settings remain untouched.
  return data;
}

/**
 * Settings_Config seed rows. Kept with the other seed records so an initial
 * database and every recreated settings tab use the same configured values.
 */
function getDefaultSettingsConfigRows_(settings, syncedAt) {
  const seedSettings = getDefaultSeedData().settings;
  const s = settings || seedSettings;
  return [
    ['Institute Name', s.instituteName || seedSettings.instituteName, 'Official Coaching Name'],
    ['Tagline', s.tagline || seedSettings.tagline, 'Coaching Slogan & Mission'],
    ['Helpline Phone', s.phone || seedSettings.phone, 'Official Contact Number'],
    ['Display Contact', s.contactDisplay || seedSettings.contactDisplay, 'Formatted Helpline'],
    ['Official Email', s.email || seedSettings.email, 'Inquiry Email'],
    ['Address', s.address || seedSettings.address, 'Center Location'],
    ['YouTube Channel', s.youtubeUrl || seedSettings.youtubeUrl, 'Official Video Channel'],
    ['Admin Name', s.adminName || seedSettings.adminName, 'Display Name of Institute Admin'],
    ['Master Admin Password', s.adminPassword || seedSettings.adminPassword, 'Password to access Admin portal'],
    ['Admin Email ID', s.adminEmail || seedSettings.adminEmail, 'Official Admin Contact / Login Email'],
    ['Lead Developer Email', s.leadDevEmail || 'anil.chahar170@gmail.com', 'Lead Developer login email'],
    ['Lead Developer Password', s.leadDevPassword || 'Anil@1310', 'Lead Developer login password'],
    ['UPI Payment ID', s.upiId || seedSettings.upiId, 'Fee Collection UPI'],
    ['Facebook Page', s.facebookUrl || seedSettings.facebookUrl, 'Social Channel'],
    ['Instagram Profile', s.instagramUrl || seedSettings.instagramUrl, 'Social Channel'],
    ['Show Requirement Labels', (s.showRequirementLabels === false || s.showRequirementLabels === 'Off' || s.showRequirementLabels === 'off' || s.showRequirementLabels === 'false' || s.showRequirementLabels === 0 || s.showRequirementLabels === '0') ? 'Off' : 'On', 'Page header Requirement #N tags (toggle in Settings)'],
    ['Chatbot Enabled', (s.chatbotEnabled === true || s.chatbotEnabled === 'On' || s.chatbotEnabled === 'on' || s.chatbotEnabled === 'true' || s.chatbotEnabled === 1) ? 'On' : 'Off', 'Developer-controlled Gemini help chatbot visibility'],
    ['Show Demo Login Button', (s.demoLoginEnabled === true || s.demoLoginEnabled === 'On' || s.demoLoginEnabled === 'on' || s.demoLoginEnabled === 'true' || s.demoLoginEnabled === 1) ? 'On' : 'Off', 'Demo login buttons on the login page'],
    ['Admin Feedback Delete', (s.allowAdminFeedbackDelete === false || s.allowAdminFeedbackDelete === 'Off' || s.allowAdminFeedbackDelete === 'off' || s.allowAdminFeedbackDelete === 'false') ? 'Off' : 'On', 'Admin delete button on Feedback Wall (toggle in Settings)'],
    ['Study Link Delete', (s.allowAdminLinkDelete === false || s.allowAdminLinkDelete === 'Off' || s.allowAdminLinkDelete === 'off' || s.allowAdminLinkDelete === 'false') ? 'Off' : 'On', 'Admin delete button on Study Links cards (toggle in Settings)'],
    ['Show Dummy / Demo Data', (s.showDummyData === false || s.showDummyData === 'Off' || s.showDummyData === 'off' || s.showDummyData === 'false' || s.dummyDataWiped === true || s.dummyDataWiped === 'true') ? 'Off' : 'On', 'Seed demo students/batches/tests visibility'],
    ['Dummy Data Wiped', (s.dummyDataWiped === true || s.dummyDataWiped === 'true') ? 'Yes' : 'No', 'Permanent clearance status before client handover'],
    ['Sheets Mirror Enabled', (s.sheetsMirrorEnabled === false || s.sheetsMirrorEnabled === 'Off' || s.sheetsMirrorEnabled === 'off' || s.sheetsMirrorEnabled === 'false') ? 'Off' : 'On', 'Google Sheets mirror backup toggle'],
    ['Theme Toggle Roles', JSON.stringify(s.themeToggleRoles || { teacher: true, student: true, admin: true }), 'Roles allowed to use the theme button'],
    ['Theme Menu Button Roles', JSON.stringify(s.themeMenuButtonRoles || { admin: true, teacher: true, student: true }), 'Roles allowed to use the theme menu'],
    ['Guide Button Roles', JSON.stringify(s.guideButtonRoles || { teacher: true, student: true, admin: true }), 'Roles allowed to see the sidebar Guide button'],
    ['Role Module Access', JSON.stringify(s.roleModuleAccess || {}), 'Per-role page visibility map'],
    ['Supabase Enabled', (s.supabaseEnabled === false || s.supabaseEnabled === 'Off' || s.supabaseEnabled === 'off' || s.supabaseEnabled === 'false') ? 'Off' : 'On', 'Supabase primary database toggle'],
    ['Supabase URL', s.supabaseUrl || 'https://srjqsofkjizwskqnzyfn.supabase.co', 'Supabase Project REST URL'],
    ['Supabase Key', s.supabaseKey || 'sb_publishable_vxonFVKPpyJjY5O-Y9mS6g_bhSYCcsS', 'Supabase API Key'],
    ['Last Auto-Sync Timestamp', syncedAt || '31 Oct 2026, 23:20:00', 'Time of last auto-sync from Web App']
  ];
}

/** Updates only legacy sample social URLs, preserving any custom sheet values. */
function migrateLegacySeedSettings_(appData) {
  if (!appData || !appData.settings) return appData;
  const replacements = {
    adminName: {
      oldValue: 'Anil Chahar',
      newValue: 'Ravi Shankar'
    },
    youtubeUrl: {
      oldValue: 'https://www.youtube.com/@chem_crush9',
      newValue: 'https://www.youtube.com/@chemcrush?si=VyfGmd_WwqQiU7j8'
    },
    facebookUrl: {
      oldValue: 'https://facebook.com',
      newValue: 'https://www.facebook.com/edivineclasses/?_rdr'
    },
    instagramUrl: {
      oldValue: 'https://instagram.com',
      newValue: 'https://www.instagram.com/divineclasses_paschimpuri?utm_source=qr&dlrf=enk4MXRodTU3YTdq'
    }
  };
  Object.keys(replacements).forEach(function (key) {
    if (appData.settings[key] === replacements[key].oldValue) {
      appData.settings[key] = replacements[key].newValue;
    }
  });
  return appData;
}

/**
 * Six clearly marked sample attendance rows for the Attendance_Register tab.
 * Dates follow the current month so the sample data is visible in attendance
 * views regardless of when the demo is opened.
 */
function getDefaultAttendanceDummySeeds_() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const statuses = ['Present', 'Present', 'Late', 'Absent', 'Present', 'Leave'];
  const studentIds = ['s1', 's2', 's5', 's6', 's8', 's9'];
  const seeds = [];
  for (let i = 0; i < studentIds.length; i++) {
    const studentId = studentIds[i];
    const batchNum = i < 2 ? 1 : i < 4 ? 2 : 3;
    const day = Math.min(i + 1, new Date(year, month + 1, 0).getDate());
    const date = new Date(year, month, day, 9, 0, 0);
    seeds.push({
      date: Utilities.formatDate(date, Session.getScriptTimeZone(), 'yyyy-MM-dd'),
      batchId: 'b' + batchNum,
      studentId: studentId,
      status: statuses[i],
      markedBy: '[DEMO] Seed data',
      updatedAt: date.toISOString()
    });
  }
  return seeds;
}

function isDummyDataWiped_() {
  try {
    const cur = dbLoadAll();
    return !!(cur && cur.settings && (cur.settings.dummyDataWiped === true || cur.settings.dummyDataWiped === 'true'));
  } catch (e) {
    return false;
  }
}

/**
 * Maintains six demo attendance rows, removing obsolete demo rows and leaving
 * genuine attendance records untouched.
 */
function ensureAttendanceDummySeeds_(sheet) {
  // Disabled: never auto-insert [DEMO] Seed data rows into live attendance sheets.
  return;
  if (!sheet || typeof getDefaultAttendanceDummySeeds_ !== 'function') return;
  if (isDummyDataWiped_()) return;
  const columnCount = 6;
  const lastRow = sheet.getLastRow();
  const rows = lastRow > 1
    ? sheet.getRange(2, 1, lastRow - 1, columnCount).getValues()
    : [];
  const seen = {};
  const demoRowsByStudent = {};
  const allowedStudentIds = {};
  getDefaultAttendanceDummySeeds_().forEach(function (record) {
    allowedStudentIds[String(record.studentId)] = true;
  });
  const obsoleteRows = [];
  rows.forEach(function (row, index) {
    const date = row[0] instanceof Date
      ? Utilities.formatDate(row[0], Session.getScriptTimeZone(), 'yyyy-MM-dd')
      : String(row[0] || '').trim();
    const key = [date, String(row[1] || ''), String(row[2] || '')].join('|');
    seen[key] = true;
    if (String(row[4] || '') === '[DEMO] Seed data' && row[2]) {
      const studentId = String(row[2]);
      if (!allowedStudentIds[studentId]) {
        obsoleteRows.push(index + 2);
      } else {
        demoRowsByStudent[studentId] = index + 2;
      }
    }
  });
  obsoleteRows.reverse().forEach(function (rowNumber) {
    sheet.deleteRow(rowNumber);
  });
  const append = [];
  getDefaultAttendanceDummySeeds_().forEach(function (record) {
    const key = [record.date, record.batchId, record.studentId].join('|');
    const existingRow = demoRowsByStudent[record.studentId];
    if (existingRow) {
      sheet.getRange(existingRow, 1, 1, columnCount).setValues([[
        record.date,
        record.batchId,
        record.studentId,
        record.status,
        record.markedBy,
        attendanceTimestampForSheet_(record.updatedAt)
      ]]);
      return;
    }
    if (seen[key]) return;
    append.push([
      record.date,
      record.batchId,
      record.studentId,
      record.status,
      record.markedBy,
      attendanceTimestampForSheet_(record.updatedAt)
    ]);
    seen[key] = true;
  });
  if (append.length) {
    sheet.getRange(sheet.getLastRow() + 1, 1, append.length, columnCount).setValues(append);
  }
}

/**
 * Adds missing demo seed records to an existing database without overwriting
 * real records. Tombstoned students and external links stay deleted.
 */
function mergeDefaultDummySeeds_(appData) {
  if (!appData) return appData;
  if (appData.settings && (appData.settings.dummyDataWiped === true || appData.settings.dummyDataWiped === 'true')) {
    return appData;
  }
  const seed = getDefaultSeedData();
  const blockedRolls = typeof getTombstones_ === 'function' ? getTombstones_('rolls') : [];
  const blockedUrls = typeof getTombstones_ === 'function' ? getTombstones_('linkUrls') : [];
  const tables = ['batches', 'students', 'materials', 'offlineTests', 'teachers', 'gallery', 'feedbacks'];

  tables.forEach(function (table) {
    if (!Array.isArray(appData[table])) appData[table] = [];
    const have = {};
    appData[table].forEach(function (record) {
      if (record && record.id) have[String(record.id)] = true;
    });

    (seed[table] || []).forEach(function (record) {
      if (!record || !record.id || have[String(record.id)]) return;
      if (table === 'students' && blockedRolls.indexOf(String(record.roll || '').trim()) !== -1) return;
      const sample = JSON.parse(JSON.stringify(record));
      sample.isDummy = true;
      appData[table].push(sample);
      have[String(record.id)] = true;
    });
  });

  // Ensure external links strictly contain only the 5 official resources (l1 to l5)
  if (!Array.isArray(appData.externalLinks) || !appData.externalLinks.length) {
    appData.externalLinks = JSON.parse(JSON.stringify(seed.externalLinks || []));
  } else {
    // Strip any accidental demo links beyond l1-l5
    appData.externalLinks = appData.externalLinks.filter(function (l) {
      return l && !String(l.title || '').startsWith('[DEMO]') && !['l6', 'l7', 'l8', 'l9', 'l10'].includes(String(l.id || '').trim());
    });
  }

  if (!Array.isArray(appData.notifications)) appData.notifications = [];
  const notificationIds = {};
  appData.notifications.forEach(function (notification) {
    if (notification && notification.id) notificationIds[String(notification.id)] = true;
  });
  (seed.notifications || []).forEach(function (notification) {
    if (!notification || notificationIds[String(notification.id)]) return;
    appData.notifications.push(JSON.parse(JSON.stringify(notification)));
    notificationIds[String(notification.id)] = true;
  });

  if (!appData.settings || typeof appData.settings !== 'object') appData.settings = {};
  Object.keys(seed.settings || {}).forEach(function (key) {
    if (appData.settings[key] === undefined) appData.settings[key] = seed.settings[key];
  });
  if (typeof enforceSixDummySeedRecordsPerTable_ === 'function') {
    enforceSixDummySeedRecordsPerTable_(appData, seed);
  }
  return appData;
}

/** Recreates the complete seed set on explicit developer request. */
function createDefaultSeedRecords_(appData) {
  if (!appData) appData = getDefaultSeedData();
  if (!appData.settings) appData.settings = {};
  appData.settings.dummyDataWiped = false;
  appData.settings.showDummyData = true;
  try {
    PropertiesService.getScriptProperties().deleteProperty('DB_tomb_rolls');
    PropertiesService.getScriptProperties().deleteProperty('DB_tomb_linkUrls');
  } catch (e) { }
  return mergeDefaultDummySeeds_(appData);
}

/**
 * ============================================================================
 * DUMMY / DEMO DATA TOGGLE (Developer controlled via Settings)
 * ============================================================================
 * settings.showDummyData === false hides seed/demo records on reads.
 * The developer Settings toggle explicitly deletes them when turned OFF;
 * turning it ON recreates them through apiCreateDummyDataAndSheets().
 */

const DUMMY_SEED_ID_SET = (function () {
  const set = {};
  // Note: l1-l5 (external study links) are intentionally NOT in this set —
  // they are always visible, even when dummy/demo data is hidden.
  ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9', 'b10',
    's1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10', 's11',
    'm1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9', 'm10',
    't1', 't2', 't3', 't4', 't5', 't6', 't7', 't8', 't9', 't10',
    'tr1', 'tr2', 'tr3', 'tr4', 'tr5', 'tr6', 'tr7', 'tr8', 'tr9', 'tr10',
    'g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8', 'g9', 'g10',
    'f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7', 'f8', 'f9', 'f10',
    'monthly_fee_s1_demo', 'monthly_fee_s2_demo', 'monthly_fee_s5_demo',
    'monthly_fee_s6_demo', 'monthly_fee_s8_demo', 'monthly_fee_s9_demo',
    'l6', 'l7', 'l8', 'l9', 'l10'
  ].forEach(function (id) { set[id] = true; });
  return set;
})();

function isDummyRecord_(rec) {
  if (!rec) return false;
  const name = String(rec.name || rec.title || '');
  return rec.isDummy === true || name.startsWith('[DEMO]') || name.startsWith('Demo ');
}

// Removes seed/demo records from the data RETURNED to clients (DB untouched).
// externalLinks (study links) are ALWAYS kept — never stripped.
function stripDummyData_(appData) {
  if (!appData || !appData.settings || appData.settings.showDummyData !== false) return appData;
  const dummyStudentIds = {};
  (appData.students || []).forEach(function (s) {
    if (s && isDummyRecord_(s)) dummyStudentIds[s.id] = true;
  });
  ['students', 'batches', 'materials', 'offlineTests', 'teachers', 'gallery', 'feedbacks', 'notifications'].forEach(function (tbl) {
    appData[tbl] = (appData[tbl] || []).filter(function (r) { return !isDummyRecord_(r); });
  });
  (appData.batches || []).forEach(function (b) {
    if (Array.isArray(b.studentIds)) {
      b.studentIds = b.studentIds.filter(function (id) { return !dummyStudentIds[id]; });
    }
  });
  (appData.offlineTests || []).forEach(function (t) {
    if (t && t.marks && typeof t.marks === 'object') {
      Object.keys(dummyStudentIds).forEach(function (sid) { delete t.marks[sid]; });
    }
  });
  return appData;
}

// Re-injects missing dummy records during sync unless the database has been
// permanently cleared. The explicit create action resets that durable flag.
function restoreDummyData_(incoming) {
  if (!incoming) return incoming;
  let cur = null;
  try { cur = dbLoadAll(); } catch (e) { }
  const isWiped = function (data) {
    return !!(data && data.settings &&
      (data.settings.dummyDataWiped === true || data.settings.dummyDataWiped === 'true'));
  };
  if (isWiped(incoming) || isWiped(cur)) {
    if (!incoming.settings || typeof incoming.settings !== 'object') incoming.settings = {};
    incoming.settings.dummyDataWiped = true;
    incoming.settings.showDummyData = false;
    stripDummyData_(incoming);
    return incoming;
  }
  // Keep existing databases up to date when new demo seeds are added.
  mergeDefaultDummySeeds_(incoming);
  const incomingOff = !incoming.settings || incoming.settings.showDummyData === false;
  const dbWasOff = !!(cur && cur.settings && cur.settings.showDummyData === false);
  // Restore when the client sends a stripped view (toggle OFF), or when the
  // toggle was just flipped back ON from a previously-stripped session
  // (client state is still missing the dummy records at that moment).
  if (!incomingOff && !dbWasOff) return incoming;
  const src = cur || getDefaultSeedData();
  const dummyStudentIds = {};
  // externalLinks excluded — study links are never stripped, so no restore needed
  ['batches', 'students', 'materials', 'offlineTests', 'teachers', 'gallery', 'feedbacks', 'notifications'].forEach(function (tbl) {
    if (!Array.isArray(incoming[tbl])) incoming[tbl] = [];
    const have = {};
    incoming[tbl].forEach(function (r) { if (r && r.id) have[r.id] = true; });
    (src[tbl] || []).forEach(function (r) {
      if (r && r.id && !have[r.id] && isDummyRecord_(r)) incoming[tbl].push(r);
    });
  });
  (src.students || []).forEach(function (s) {
    if (s && isDummyRecord_(s)) dummyStudentIds[s.id] = true;
  });
  // Restore stripped dummy student references in batches/tests that still exist
  (incoming.batches || []).forEach(function (b) {
    if (!Array.isArray(b.studentIds)) b.studentIds = [];
    Object.keys(dummyStudentIds).forEach(function (sid) {
      const orig = (src.batches || []).find(function (ob) { return ob.id === b.id; });
      if (orig && Array.isArray(orig.studentIds) && orig.studentIds.indexOf(sid) !== -1 && b.studentIds.indexOf(sid) === -1) {
        b.studentIds.push(sid);
      }
    });
  });
  return incoming;
}
