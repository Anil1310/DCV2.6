function formatSheetPhotoCell_(val) { const s = String(val || ''); return /^data:image\//i.test(s) ? '' : s; }

/**
 * Hard-coded Google Sheets tab schema, sheet API sync, and formatting helpers.
 * Demo record definitions remain in Seeds.js.
 */

/** Hard-coded spreadsheet API tab list used by the creator and sync routines. */
function getRequiredSheetTabNames_() {
  return [
    'db_json',
    'students',
    'teachers',
    'batches',
    'offline_tests',
    'feedbacks',
    'materials',
    'gallery',
    'external_links',
    'notifications',
    'Settings_Config',
    ATTENDANCE_SHEET_NAME
  ];
}

/** Add a spreadsheet menu for explicit demo-data creation. */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Divine Classes')
    .addItem('Create Dummy Data', 'menuCreateDummyDataAndSheets')
    .addToUi();
}

/** Runs from the Divine Classes spreadsheet menu. */
function menuCreateDummyDataAndSheets() {
  const ui = SpreadsheetApp.getUi();
  const result = apiCreateDummyDataAndSheets();
  if (!result || !result.success) {
    ui.alert('Dummy data was not fully created',
      (result && result.error) || 'An unexpected error occurred.', ui.ButtonSet.OK);
    return;
  }

  ui.alert('Dummy data created',
    'Demo records were added and ' + result.sheetCount + ' tabs were rebuilt.',
    ui.ButtonSet.OK);
}

/**
 * Universal Formatter for all Google Sheet tabs:
 * 1. Enforces Font Family 'Calibri' across all cells
 * 2. Enforces Font Size 10 across all cells
 * 3. Freezes header row (Row 1) with 28px height, bold font, and custom color
 * 4. Trims all unnecessary blank trailing columns and rows
 * 5. Sets tab color for instant visual navigation
 * 6. Auto-resizes column widths
 */
function formatAndTrimSheet(sheet, numColumns, numRows, headerColor, tabColor) {
  // Keep diagnostics safe even when a caller accidentally passes no sheet.
  // Previously the catch handler called sheet.getName(), masking the original
  // problem with "Cannot read properties of undefined (reading 'getName')".
  const sheetName = sheet && typeof sheet.getName === 'function'
    ? sheet.getName()
    : '<missing sheet>';
  if (!sheet) {
    Logger.log('Formatting error on ' + sheetName + ': sheet argument is undefined.');
    return;
  }
  try {
    // 1. Freeze header row
    sheet.setFrozenRows(1);

    // 2. Adjust columns: ensure exactly numColumns exist, delete trailing blank columns
    const maxCols = sheet.getMaxColumns();
    if (maxCols > numColumns) {
      sheet.deleteColumns(numColumns + 1, maxCols - numColumns);
    } else if (maxCols < numColumns) {
      sheet.insertColumnsAfter(maxCols, numColumns - maxCols);
    }

    // 3. Trim extra blank rows (leave 1 row padding for clean boundary)
    const maxRows = sheet.getMaxRows();
    const neededRows = Math.max(numRows, 2);
    if (maxRows > neededRows + 1) {
      sheet.deleteRows(neededRows + 2, maxRows - (neededRows + 1));
    }

    // 4. Set entire active range to Calibri, Font Size 8
    const fullRange = sheet.getRange(1, 1, Math.min(sheet.getMaxRows(), neededRows + 1), numColumns);
    fullRange.setFontFamily('Calibri');
    fullRange.setFontSize(8);
    fullRange.setVerticalAlignment('middle');

    // 5. Header row styling (Calibri, Size 8, Bold, Header Background, White Text)
    const headerRange = sheet.getRange(1, 1, 1, numColumns);
    headerRange.setFontFamily('Calibri');
    headerRange.setFontSize(8);
    headerRange.setFontWeight('bold');
    if (headerColor) {
      headerRange.setBackground(headerColor);
      headerRange.setFontColor('#ffffff');
    }
    sheet.setRowHeight(1, 28);

    // 6. Set tab color if supported
    if (tabColor && sheet.setTabColor) {
      sheet.setTabColor(tabColor);
    }

    // 7. Auto-fit column widths
    sheet.autoResizeColumns(1, numColumns);
  } catch (err) {
    Logger.log('Formatting error on ' + sheetName + ': ' + err.toString());
  }
}

/**
 * Generates human-friendly Google Sheets tab views for the client
 * Includes Login Passwords and Access Status (Active vs Blocked) columns,
 * freezes the first header row on each tab, and deletes blank columns automatically.
 * When preserveProtectedTabs is true, Settings_Config and External_Links_Hub are untouched.
 */
function syncReadableSheets(ss, data, throwOnError, preserveProtectedTabs, onlyTables) {
  try {
    const tableFilter = Array.isArray(onlyTables) && onlyTables.length
      ? onlyTables.map(function (t) { return String(t || '').toLowerCase(); })
      : null;
    const shouldSyncTable = function () {
      if (!tableFilter) return true;
      for (let i = 0; i < arguments.length; i++) {
        if (tableFilter.indexOf(String(arguments[i] || '').toLowerCase()) !== -1) return true;
      }
      return false;
    };

    // Recreate the complete tab set if any tab was deleted. The data tabs are
    // repopulated below from the full Cloud DB state; DB_JSON is a hidden
    // snapshot and Attendance_Register has its own header/seed helper.
    if (!tableFilter) {
      getRequiredSheetTabNames_().forEach(function(name) {
        if (preserveProtectedTabs && (name === 'external_links' || name === 'Settings_Config')) return;
        if (!ss.getSheetByName(name)) ss.insertSheet(name);
      });
      const snapshotSheet = ss.getSheetByName('db_json');
      if (snapshotSheet) {
        snapshotSheet.getRange(1, 1).setValue(JSON.stringify(data || {}));
        formatAndTrimSheet(snapshotSheet, 1, 1, '#0f172a');
        if (!snapshotSheet.isSheetHidden()) snapshotSheet.hideSheet();
      }
    }

    // A. Sync Students Sheet with Passwords and Authorization Status
    if (shouldSyncTable('students')) {
      let stuSheet = ss.getSheetByName('students');
      if (!stuSheet) {
        stuSheet = ss.insertSheet('students');
      }
      stuSheet.clear();
      const headers = ['Roll No', 'Student Name', 'Login Password', 'Access Status', 'Parent Name', 'Contact Phone', 'Total Fee (INR)', 'Paid Fee (INR)', 'Pending Dues (INR)', 'Fee Due Date', 'Last Reminder Sent', 'Admission Date', 'Monthly Fee (INR)', 'Profile Photo URL'];
      const rows = [headers];
      (data.students || []).forEach(function(s) {
        const balance = (s.totalFee || 0) - (s.paidFee || 0);
        rows.push([
          s.roll || '',
          s.name || '',
          s.password || 'password123',
          s.status || 'Active',
          s.parentName || '',
          s.phone || '',
          s.totalFee || 0,
          s.paidFee || 0,
          balance,
          balance <= 0 ? 'Fully Paid' : (s.dueDate || 'Pending'),
          s.lastReminder || 'Never',
          s.admissionDate || '',
          s.monthlyFee || 0,
          formatSheetPhotoCell_(s.photo)
        ]);
      });
      stuSheet.getRange(1, 1, rows.length, headers.length).setValues(rows);
      stuSheet.getRange(1, 1, 1, headers.length).setFontWeight('bold').setBackground('#4f46e5').setFontColor('#ffffff');
      
      // Batch Highlight Access Status column (range calls instead of per-cell)
      if (rows.length > 1) {
        const statusBg = [];
        const statusFc = [];
        for (let i = 1; i < rows.length; i++) {
          if (rows[i][3] === 'Blocked') {
            statusBg.push(['#fee2e2']);
            statusFc.push(['#991b1b']);
          } else if (rows[i][3] === 'Inactive') {
            statusBg.push(['#f1f5f9']);
            statusFc.push(['#64748b']);
          } else {
            statusBg.push(['#dcfce7']);
            statusFc.push(['#166534']);
          }
        }
        stuSheet.getRange(2, 4, statusBg.length, 1).setBackgrounds(statusBg);
        stuSheet.getRange(2, 4, statusFc.length, 1).setFontColors(statusFc);
        stuSheet.getRange(2, 4, statusBg.length, 1).setFontWeight('bold');
      }
      
      // Freeze header row and delete all blank columns
      formatAndTrimSheet(stuSheet, headers.length, rows.length);
    }

    // B. Sync Teachers Sheet with Login Email, Passwords and Access Status
    if (shouldSyncTable('teachers')) {
      let teachSheet = ss.getSheetByName('teachers');
      if (!teachSheet) {
        teachSheet = ss.insertSheet('teachers');
      }
      teachSheet.clear();
      const trHeaders = ['Teacher ID', 'Teacher Name', 'Subject', 'Login Email', 'Login Password', 'Access Status', 'Contact Phone', 'Qualification', 'Experience', 'Specialization', 'Biography', 'Profile Photo URL'];
      const trRows = [trHeaders];
      (data.teachers || []).forEach(function(tr) {
        trRows.push([
          tr.id || '',
          tr.name || '',
          tr.subject || '',
          tr.email || '',
          tr.password || 'teacher123',
          tr.status || 'Active',
          tr.phone || '',
          tr.qualification || '',
          tr.experience || '',
          tr.specialization || '',
          tr.bio || '',
          formatSheetPhotoCell_(tr.photo)
        ]);
      });
      teachSheet.getRange(1, 1, trRows.length, trHeaders.length).setValues(trRows);
      teachSheet.getRange(1, 1, 1, trHeaders.length).setFontWeight('bold').setBackground('#0284c7').setFontColor('#ffffff');
      // Batch Highlight Access Status column (range calls instead of per-cell)
      if (trRows.length > 1) {
        const trStatusBg = [];
        const trStatusFc = [];
        for (let i = 1; i < trRows.length; i++) {
          if (trRows[i][5] === 'Blocked') {
            trStatusBg.push(['#fee2e2']);
            trStatusFc.push(['#991b1b']);
          } else if (trRows[i][5] === 'Inactive') {
            trStatusBg.push(['#f1f5f9']);
            trStatusFc.push(['#64748b']);
          } else {
            trStatusBg.push(['#dcfce7']);
            trStatusFc.push(['#166534']);
          }
        }
        teachSheet.getRange(2, 6, trStatusBg.length, 1).setBackgrounds(trStatusBg);
        teachSheet.getRange(2, 6, trStatusFc.length, 1).setFontColors(trStatusFc);
        teachSheet.getRange(2, 6, trStatusBg.length, 1).setFontWeight('bold');
      }
      formatAndTrimSheet(teachSheet, trHeaders.length, trRows.length);
    }

    // C. Sync Batches Sheet
    if (shouldSyncTable('batches')) {
      let batchSheet = ss.getSheetByName('batches');
      if (!batchSheet) {
        batchSheet = ss.insertSheet('batches');
      }
      batchSheet.clear();
      const bHeaders = ['Batch ID', 'Batch Name', 'Subjects', 'Schedule', 'Classroom / Hall', 'Lead Faculty', 'Teacher ID', 'Teacher Email', 'Student Count'];
      const bRows = [bHeaders];
      (data.batches || []).forEach(function(b) {
        bRows.push([
          b.id || '',
          b.name || '',
          b.subject || '',
          b.schedule || '',
          b.room || '',
          b.teacher || '',
          b.teacherId || '',
          b.teacherEmail || '',
          (b.studentIds || []).length
        ]);
      });
      batchSheet.getRange(1, 1, bRows.length, bHeaders.length).setValues(bRows);
      batchSheet.getRange(1, 1, 1, bHeaders.length).setFontWeight('bold').setBackground('#059669').setFontColor('#ffffff');
      formatAndTrimSheet(batchSheet, bHeaders.length, bRows.length);
    }

    // D. Sync Offline Tests
    if (shouldSyncTable('tests', 'marks', 'fees')) {
      let testSheet = ss.getSheetByName('offline_tests');
      if (!testSheet) {
        testSheet = ss.insertSheet('offline_tests');
      }
      testSheet.clear();
      const tHeaders = ['Test ID', 'Test Title', 'Subject', 'Date', 'Max Marks', 'Student Name', 'Marks Obtained', 'Percentage', 'Teacher Remarks'];
      const tRows = [tHeaders];
      
      const studentMap = {};
      (data.students || []).forEach(function(s) { studentMap[s.id] = s.name + ' (' + s.roll + ')'; });

      (data.offlineTests || []).forEach(function(t) {
        const marks = t.marks || {};
        Object.keys(marks).forEach(function(sid) {
          const entry = marks[sid] || {};
          const pct = t.maxMarks ? Math.round((entry.score / t.maxMarks) * 100) + '%' : '-';
          tRows.push([
            t.id,
            t.title,
            t.subject,
            t.date,
            t.maxMarks,
            studentMap[sid] || sid,
            entry.score !== undefined ? entry.score : '',
            pct,
            entry.remarks || ''
          ]);
        });
      });

      testSheet.getRange(1, 1, tRows.length, tHeaders.length).setValues(tRows);
      testSheet.getRange(1, 1, 1, tHeaders.length).setFontWeight('bold').setBackground('#d97706').setFontColor('#ffffff');
      formatAndTrimSheet(testSheet, tHeaders.length, tRows.length);
    }

    // E. Sync Feedback Sheet
    if (shouldSyncTable('feedback')) {
      let fbSheet = ss.getSheetByName('feedbacks');
      if (!fbSheet) {
        fbSheet = ss.insertSheet('feedbacks');
      }
      fbSheet.clear();
      const fbHeaders = ['Author Name', 'Role (Parent/Student)', 'Batch', 'Category', 'Rating (Stars)', 'Date', 'Feedback Comment'];
      const fbRows = [fbHeaders];
      (data.feedbacks || []).forEach(function(f) {
        fbRows.push([
          f.authorName || '',
          f.role || '',
          f.batchName || '',
          f.category || '',
          f.rating || 5,
          f.date || '',
          f.comment || ''
        ]);
      });
      fbSheet.getRange(1, 1, fbRows.length, fbHeaders.length).setValues(fbRows);
      fbSheet.getRange(1, 1, 1, fbHeaders.length).setFontWeight('bold').setBackground('#7c3aed').setFontColor('#ffffff');
      formatAndTrimSheet(fbSheet, fbHeaders.length, fbRows.length);
    }

    // F. Sync Materials Sheet (Assignments, DPPs, Test Papers)
    if (shouldSyncTable('materials')) {
      let matSheet = ss.getSheetByName('materials');
      if (!matSheet) {
        matSheet = ss.insertSheet('materials');
      }
      matSheet.clear();
      const mHeaders = ['Material ID', 'Title', 'Batch Name', 'Category', 'Upload Date', 'Uploaded By', 'File Size', 'Downloads', 'Description', 'Download URL', 'Google Drive Link'];
      const mRows = [mHeaders];
      const batchMap = {};
      (data.batches || []).forEach(function(b) { batchMap[b.id] = b.name; });

      (data.materials || []).forEach(function(m) {
        mRows.push([
          m.id || '',
          m.title || '',
          batchMap[m.batchId] || m.batchId || 'All Batches',
          m.category || 'Assignment PDF',
          m.uploadDate || '',
          m.uploadedBy || '',
          m.fileSize || '',
          m.downloads || 0,
          m.description || '',
          m.downloadUrl || m.driveUrl || '',
          m.driveUrl || ''
        ]);
      });
      matSheet.getRange(1, 1, mRows.length, mHeaders.length).setValues(mRows);
      matSheet.getRange(1, 1, 1, mHeaders.length).setFontWeight('bold').setBackground('#2563eb').setFontColor('#ffffff');
      formatAndTrimSheet(matSheet, mHeaders.length, mRows.length);
    }

    // G. Sync Gallery Banners Sheet (Results & Achievements)
    if (shouldSyncTable('gallery', 'links', 'notifications')) {
      let galSheet = ss.getSheetByName('gallery');
      if (!galSheet) {
        galSheet = ss.insertSheet('gallery');
      }
      galSheet.clear();
      const gHeaders = ['Banner ID', 'Title', 'Category', 'Date', 'Caption', 'Badge / AIR Rank', 'Image URL'];
      const gRows = [gHeaders];
      (data.gallery || []).forEach(function(g) {
        gRows.push([
          g.id || '',
          g.title || '',
          g.category || '',
          g.date || '',
          g.caption || '',
          g.badge || '',
          g.imageUrl || ''
        ]);
      });
      galSheet.getRange(1, 1, gRows.length, gHeaders.length).setValues(gRows);
      galSheet.getRange(1, 1, 1, gHeaders.length).setFontWeight('bold').setBackground('#db2777').setFontColor('#ffffff');
      formatAndTrimSheet(galSheet, gHeaders.length, gRows.length);
    }

    // G2. Sync External Study Links Hub Sheet (always visible to all roles)
    if (!preserveProtectedTabs) {
      let linkSheet = ss.getSheetByName('external_links');
      if (!linkSheet) {
        linkSheet = ss.insertSheet('external_links');
      }
      linkSheet.clear();
      const lHeaders = ['Link ID', 'Resource Title', 'Provider / Portal', 'Subject Tag', 'External URL', 'Google Drive Shortcut Link', 'Description', 'Date Added'];
      const lRows = [lHeaders];
      (data.externalLinks || []).forEach(function(l) {
        lRows.push([
          l.id || '',
          l.title || '',
          l.provider || '',
          l.subject || '',
          l.url || '',
          l.driveUrl || '',
          l.description || '',
          l.dateAdded || ''
        ]);
      });
      linkSheet.getRange(1, 1, lRows.length, lHeaders.length).setValues(lRows);
      linkSheet.getRange(1, 1, 1, lHeaders.length).setFontWeight('bold').setBackground('#4f46e5').setFontColor('#ffffff');
      formatAndTrimSheet(linkSheet, lHeaders.length, lRows.length);
    }

    // G3. Sync Notifications Sheet
    {
      let notifSheet = ss.getSheetByName('notifications');
      if (!notifSheet) {
        notifSheet = ss.insertSheet('notifications');
      }
      notifSheet.clear();
      const nHeaders = ['ID', 'Title', 'Message', 'Time', 'Type', 'Target Role', 'Action Tab', 'Batch', 'Read'];
      const nRows = [nHeaders];
      (data.notifications || []).forEach(function(n) {
        nRows.push([
          n.id || '',
          n.title || '',
          n.message || '',
          n.time || '',
          n.type || 'info',
          n.targetRole || n.target_role || 'all',
          n.actionTab || n.action_tab || '',
          n.batchName || n.batch_name || '',
          Boolean(n.read)
        ]);
      });
      notifSheet.getRange(1, 1, nRows.length, nHeaders.length).setValues(nRows);
      notifSheet.getRange(1, 1, 1, nHeaders.length).setFontWeight('bold').setBackground('#0ea5e9').setFontColor('#ffffff');
      formatAndTrimSheet(notifSheet, nHeaders.length, nRows.length);
    }

    // H. Sync Institute Settings Config
    if (!preserveProtectedTabs && data.settings && shouldSyncTable('settings')) {
      let setSheet = ss.getSheetByName('Settings_Config');
      if (!setSheet) {
        setSheet = ss.insertSheet('Settings_Config');
      }
      setSheet.clear();
      const sHeaders = ['Setting Parameter', 'Configured Value', 'Description'];
      // Settings_Config preserves live settings so user and developer toggles stay saved
      const sRows = [sHeaders].concat(getDefaultSettingsConfigRows_(data.settings || getDefaultSeedData().settings));

      setSheet.getRange(1, 1, sRows.length, sHeaders.length).setValues(sRows);
      setSheet.getRange(1, 1, 1, sHeaders.length).setFontWeight('bold').setBackground('#334155').setFontColor('#ffffff');
      formatAndTrimSheet(setSheet, sHeaders.length, sRows.length);
    }

    // Attendance is maintained in its own tab, sync Supabase/cloud attendanceRecords when present.
    if (shouldSyncTable('attendance')) {
    let attendanceSheet = ss.getSheetByName(ATTENDANCE_SHEET_NAME);
    if (!attendanceSheet) attendanceSheet = ss.insertSheet(ATTENDANCE_SHEET_NAME);
    const isWiped = Boolean(data.settings && (data.settings.dummyDataWiped === true || data.settings.dummyDataWiped === 'true'));
    if (Array.isArray(data.attendanceRecords) && data.attendanceRecords.length > 0) {
      const latestByDayStudent = {};
      data.attendanceRecords.forEach(function(r) {
        if (!r || !r.date) return;
        const markedBy = String(r.markedBy || r.marked_by || '');
        if (markedBy === '[DEMO] Seed data') return;
        const dateStr = normalizeAttendanceDate_(r.date);
        const batchId = String(r.batchId || r.batch_id || '');
        const studentId = String(r.studentId || r.student_id || '');
        const status = String(r.status || 'Present');
        if (!dateStr || !batchId || !studentId) return;
        const key = dateStr + '|' + studentId;
        const tsVal = r.updatedAt || r.updated_at ? new Date(r.updatedAt || r.updated_at) : new Date(0);
        const tsMs = isNaN(tsVal.getTime()) ? 0 : tsVal.getTime();
        if (!latestByDayStudent[key] || tsMs >= latestByDayStudent[key].tsMs) {
          latestByDayStudent[key] = {
            tsMs: tsMs,
            row: [dateStr, batchId, studentId, status, markedBy, tsMs > 0 ? tsVal : new Date()]
          };
        }
      });
      const attRows = [ATTENDANCE_HEADERS].concat(Object.keys(latestByDayStudent).map(function(k) { return latestByDayStudent[k].row; }));
      attendanceSheet.clear();
      attendanceSheet.getRange(1, 1, attRows.length, ATTENDANCE_HEADERS.length).setValues(attRows);
      attendanceSheet.getRange(1, 1, 1, ATTENDANCE_HEADERS.length).setFontWeight('bold').setBackground('#4f46e5').setFontColor('#ffffff');
      formatAndTrimSheet(attendanceSheet, ATTENDANCE_HEADERS.length, attRows.length, '#4f46e5');
    } else if (isWiped) {
      try {
        const aLast = attendanceSheet.getLastRow();
        if (aLast > 1) {
          const aVals = attendanceSheet.getRange(2, 1, aLast - 1, ATTENDANCE_HEADERS.length).getValues();
          const keepRows = [];
          aVals.forEach(function(r) {
            if (String(r[4] || '') !== '[DEMO] Seed data') keepRows.push(r);
          });
          attendanceSheet.clear();
          const newA = [ATTENDANCE_HEADERS].concat(keepRows);
          attendanceSheet.getRange(1, 1, newA.length, ATTENDANCE_HEADERS.length).setValues(newA);
          attendanceSheet.getRange(1, 1, 1, ATTENDANCE_HEADERS.length).setFontWeight('bold').setBackground('#4f46e5').setFontColor('#ffffff');
          formatAndTrimSheet(attendanceSheet, ATTENDANCE_HEADERS.length, newA.length, '#4f46e5');
        }
      } catch (ae) {}
    } else {
      formatAndTrimSheet(attendanceSheet, ATTENDANCE_HEADERS.length, attendanceSheet.getLastRow(), '#4f46e5');
    }
    formatAttendanceTimestampColumn_(attendanceSheet);
    }
  } catch (err) {
    Logger.log('Error creating readable sheets: ' + err.toString());
    if (throwOnError) throw err;
  }
}

/**
 * Writes rows incrementally: only updates cells/rows that actually changed,
 * appends new rows, and trims deleted trailing rows without clearing unchanged data.
 */
function writeSheetIncrementally_(sheet, rows, headerColor) {
  if (!sheet || !Array.isArray(rows) || !rows.length) return;
  const numCols = rows[0].length;
  const existingLastRow = sheet.getLastRow();
  const existingLastCol = sheet.getLastColumn();

  const normalizeCell = function (v) {
    if (v instanceof Date) return v.toISOString();
    return v === null || v === undefined ? '' : String(v);
  };

  if (existingLastRow < 1 || existingLastCol < numCols) {
    sheet.clear();
    sheet.getRange(1, 1, rows.length, numCols).setValues(rows);
    sheet.getRange(1, 1, 1, numCols).setFontWeight('bold').setBackground(headerColor || '#0f172a').setFontColor('#ffffff');
    formatAndTrimSheet(sheet, numCols, rows.length, headerColor);
    return;
  }

  const existing = sheet.getRange(1, 1, existingLastRow, numCols).getValues();
  // Check header row first; if header changed, rewrite cleanly
  let headerChanged = false;
  for (let c = 0; c < numCols; c++) {
    if (normalizeCell(existing[0][c]) !== normalizeCell(rows[0][c])) {
      headerChanged = true;
      break;
    }
  }
  if (headerChanged) {
    sheet.clear();
    sheet.getRange(1, 1, rows.length, numCols).setValues(rows);
    sheet.getRange(1, 1, 1, numCols).setFontWeight('bold').setBackground(headerColor || '#0f172a').setFontColor('#ffffff');
    formatAndTrimSheet(sheet, numCols, rows.length, headerColor);
    return;
  }

  // Update only changed existing rows
  const commonCount = Math.min(existing.length, rows.length);
  for (let r = 1; r < commonCount; r++) {
    let rowChanged = false;
    for (let c = 0; c < numCols; c++) {
      if (normalizeCell(existing[r][c]) !== normalizeCell(rows[r][c])) {
        rowChanged = true;
        break;
      }
    }
    if (rowChanged) {
      sheet.getRange(r + 1, 1, 1, numCols).setValues([rows[r]]);
    }
  }

  // Append newly added rows
  if (rows.length > existing.length) {
    const newRows = rows.slice(existing.length);
    sheet.getRange(existing.length + 1, 1, newRows.length, numCols).setValues(newRows);
  }

  // Remove deleted trailing rows
  if (existing.length > rows.length) {
    sheet.deleteRows(rows.length + 1, existing.length - rows.length);
  }
}

/**
 * Incrementally syncs only the specified changed tables from Supabase to Google Sheets.
 */
function apiSyncChangedTablesToSheets(tables) {
  try {
    const tableList = Array.isArray(tables) ? tables.filter(Boolean) : [];
    if (!tableList.length) return { success: true, skipped: true };
    const ss = getDbSpreadsheet();
    if (!ss) return { success: false, error: 'Database sheet unavailable' };
    const sbData = loadFromSupabase_();
    if (!sbData) return { success: false, error: 'Could not read from Supabase' };

    const lower = tableList.map(function (t) { return String(t || '').toLowerCase(); });
    const has = function (name) { return lower.indexOf(name) !== -1; };

    if (has('students')) {
      let stuSheet = ss.getSheetByName('students') || ss.insertSheet('students');
      const headers = ['Roll No', 'Student Name', 'Login Password', 'Access Status', 'Parent Name', 'Contact Phone', 'Total Fee (INR)', 'Paid Fee (INR)', 'Pending Dues (INR)', 'Fee Due Date', 'Last Reminder Sent', 'Admission Date', 'Monthly Fee (INR)', 'Profile Photo URL'];
      const rows = [headers];
      (sbData.students || []).forEach(function (s) {
        const balance = (s.totalFee || 0) - (s.paidFee || 0);
        rows.push([
          s.roll || s.id || '', s.name || '', s.password || 'password123', s.status || 'Active',
          s.parentName || '', s.phone || '', s.totalFee || 0, s.paidFee || 0, balance,
          s.dueDate || 'Fully Paid', s.lastReminder || '-', s.admissionDate || '', s.monthlyFee || 0, formatSheetPhotoCell_(s.photo)
        ]);
      });
      writeSheetIncrementally_(stuSheet, rows, '#0f172a');
    }

    if (has('teachers')) {
      let teachSheet = ss.getSheetByName('teachers') || ss.insertSheet('teachers');
      const trHeaders = ['Teacher ID', 'Teacher Name', 'Login Email', 'Login Password', 'Access Status', 'Assigned Subject', 'Qualification', 'Experience', 'Phone', 'Specialization', 'Profile Bio', 'Profile Photo URL'];
      const trRows = [trHeaders];
      (sbData.teachers || []).forEach(function (t) {
        trRows.push([
          t.id || '', t.name || '', t.email || '', t.password || 'teacher123', t.status || 'Active',
          t.subject || '', t.qualification || '', t.experience || '', t.phone || '',
          t.specialization || '', t.bio || '', t.photo || ''
        ]);
      });
      writeSheetIncrementally_(teachSheet, trRows, '#1e3a8a');
    }

    if (has('batches')) {
      let batchSheet = ss.getSheetByName('batches') || ss.insertSheet('batches');
      const bHeaders = ['Batch ID', 'Batch Name', 'Subjects', 'Schedule', 'Classroom Hall', 'Lead Faculty', 'Student Count'];
      const bRows = [bHeaders];
      (sbData.batches || []).forEach(function (b) {
        bRows.push([b.id || '', b.name || '', b.subject || '', b.schedule || '', b.room || '', b.teacher || '', (b.studentIds || []).length]);
      });
      writeSheetIncrementally_(batchSheet, bRows, '#4338ca');
    }

    if (has('tests') || has('marks') || has('fees')) {
      let testSheet = ss.getSheetByName('offline_tests') || ss.insertSheet('offline_tests');
      const tHeaders = ['Test ID', 'Test Title', 'Batch Name', 'Subject', 'Date', 'Max Marks', 'Duration', 'Room', 'Status'];
      const tRows = [tHeaders];
      (sbData.offlineTests || []).forEach(function (t) {
        tRows.push([t.id || '', t.title || '', t.batchName || '', t.subject || '', t.date || '', t.maxMarks || 0, t.duration || '', t.room || '', t.status || '']);
      });
      writeSheetIncrementally_(testSheet, tRows, '#047857');
    }

    if (has('feedback')) {
      let fbSheet = ss.getSheetByName('feedbacks') || ss.insertSheet('feedbacks');
      const fbHeaders = ['Feedback ID', 'Student Name', 'Student Roll', 'Batch', 'Rating (1-5)', 'Feedback Type', 'Comment', 'Date'];
      const fbRows = [fbHeaders];
      (sbData.feedbacks || []).forEach(function (f) {
        fbRows.push([f.id || '', f.studentName || '', f.studentRoll || '', f.batch || '', f.rating || 5, f.type || '', f.comment || '', f.date || '']);
      });
      writeSheetIncrementally_(fbSheet, fbRows, '#b45309');
    }

    if (has('materials')) {
      let matSheet = ss.getSheetByName('materials') || ss.insertSheet('materials');
      const mHeaders = ['Material ID', 'Title', 'Subject', 'Batch', 'Type', 'Download URL', 'Upload Date', 'File Size'];
      const mRows = [mHeaders];
      (sbData.materials || []).forEach(function (m) {
        mRows.push([m.id || '', m.title || '', m.subject || '', m.batch || '', m.type || '', m.downloadUrl || m.driveUrl || '', m.uploadDate || '', m.size || '']);
      });
      writeSheetIncrementally_(matSheet, mRows, '#7c2d12');
    }

    if (has('gallery')) {
      let galSheet = ss.getSheetByName('gallery') || ss.insertSheet('gallery');
      const gHeaders = ['Banner ID', 'Title', 'Category', 'Date', 'Caption', 'Badge / AIR Rank', 'Image URL'];
      const gRows = [gHeaders];
      (sbData.gallery || []).forEach(function (g) {
        gRows.push([
          g.id || '',
          g.title || '',
          g.category || '',
          g.date || '',
          g.caption || '',
          g.badge || '',
          g.imageUrl || ''
        ]);
      });
      writeSheetIncrementally_(galSheet, gRows, '#db2777');
    }

    if (has('links') || has('external_links')) {
      let linkSheet = ss.getSheetByName('external_links') || ss.insertSheet('external_links');
      const lHeaders = ['Link ID', 'Resource Title', 'Provider / Portal', 'Subject Tag', 'External URL', 'Google Drive Shortcut Link', 'Description', 'Date Added'];
      const lRows = [lHeaders];
      (sbData.externalLinks || []).forEach(function (l) {
        lRows.push([
          l.id || '',
          l.title || '',
          l.provider || '',
          l.subject || '',
          l.url || '',
          l.driveUrl || '',
          l.description || '',
          l.dateAdded || ''
        ]);
      });
      writeSheetIncrementally_(linkSheet, lRows, '#4f46e5');
    }

    if (has('notifications')) {
      let notifSheet = ss.getSheetByName('notifications') || ss.insertSheet('notifications');
      const nHeaders = ['ID', 'Title', 'Message', 'Time', 'Type', 'Target Role', 'Action Tab', 'Batch', 'Read'];
      const nRows = [nHeaders];
      (sbData.notifications || []).forEach(function (n) {
        nRows.push([
          n.id || '',
          n.title || '',
          n.message || '',
          n.time || '',
          n.type || 'info',
          n.targetRole || n.target_role || 'all',
          n.actionTab || n.action_tab || '',
          n.batchName || n.batch_name || '',
          Boolean(n.read)
        ]);
      });
      writeSheetIncrementally_(notifSheet, nRows, '#0ea5e9');
    }

    if ((has('settings') || has('settings_config')) && sbData.settings) {
      let setSheet = ss.getSheetByName('Settings_Config') || ss.insertSheet('Settings_Config');
      const sHeaders = ['Setting Parameter', 'Configured Value', 'Description'];
      const sRows = [sHeaders].concat(getDefaultSettingsConfigRows_(sbData.settings || getDefaultSeedData().settings));
      writeSheetIncrementally_(setSheet, sRows, '#334155');
    }

    if (has('attendance')) {
      let attendanceSheet = ss.getSheetByName(ATTENDANCE_SHEET_NAME) || ss.insertSheet(ATTENDANCE_SHEET_NAME);
      const latestByDayStudent = {};
      (sbData.attendanceRecords || []).forEach(function (r) {
        if (!r || !r.date) return;
        const markedBy = String(r.markedBy || r.marked_by || '');
        if (markedBy === '[DEMO] Seed data') return;
        const dateStr = normalizeAttendanceDate_(r.date);
        const batchId = String(r.batchId || r.batch_id || '');
        const studentId = String(r.studentId || r.student_id || '');
        const status = String(r.status || 'Present');
        if (!dateStr || !batchId || !studentId) return;
        const key = dateStr + '|' + studentId;
        const tsVal = r.updatedAt || r.updated_at ? new Date(r.updatedAt || r.updated_at) : new Date(0);
        const tsMs = isNaN(tsVal.getTime()) ? 0 : tsVal.getTime();
        if (!latestByDayStudent[key] || tsMs >= latestByDayStudent[key].tsMs) {
          latestByDayStudent[key] = {
            tsMs: tsMs,
            row: [dateStr, batchId, studentId, status, markedBy, tsMs > 0 ? tsVal : new Date()]
          };
        }
      });
      const attRows = [ATTENDANCE_HEADERS].concat(Object.keys(latestByDayStudent).map(function (k) { return latestByDayStudent[k].row; }));
      writeSheetIncrementally_(attendanceSheet, attRows, '#4f46e5');
      formatAttendanceTimestampColumn_(attendanceSheet);
    }

    return { success: true, syncedTables: tableList };
  } catch (err) {
    return { success: false, error: err.message || String(err) };
  }
}
