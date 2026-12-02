/** @OnlyCurrentDoc */  // Asks only for access to this one spreadsheet, not all of the owner's files.
// Google Apps Script: receives entries from the two forms in dashboard.html and appends
// them as rows to the spreadsheet this script is bound to, one tab per form.
// Setup: see SETUP.md. Deploy as a web app (Execute as: Me, Who has access: Anyone).
//
// The page sends a "form" field naming which form it came from. Entries without it are
// treated as pain points (older page versions).

const MAX_LENGTH = 1000;

const FORMS = {
  // Pain points. The column order matches painpoints.csv, plus submitted_at at the end,
  // so reviewed rows can be copied into painpoints.csv after anonymising them.
  painpoint: {
    sheet: "Submissions",
    columns: ["pain_id", "interview_id", "process", "process_step", "missing_input",
      "delivery_recommendation", "affected_people", "hours_monthly", "hours_monthly_company", "evidence_basis", "source_ref",
      "data_status", "submitted_at"],
    // Fields the form sends. None is required, but an entry with all of them empty is rejected.
    fields: ["process", "process_step", "missing_input", "delivery_recommendation", "affected_people", "hours_monthly", "hours_monthly_company"],
    numeric: ["hours_monthly", "hours_monthly_company"],
    // Fields the sender may not set are filled in here.
    fixed: () => ({
      pain_id: "C" + Date.now().toString(36).toUpperCase(),
      interview_id: "CONTRIB",
      evidence_basis: "Practitioner-contributed",
      source_ref: "",
      data_status: "CONTRIBUTED",
    }),
  },
  // Tools used at the contributor's company. Kept private; not shown on the page.
  techstack: {
    sheet: "TechStack",
    columns: ["company", "position", "tech_stack", "submitted_at"],
    fields: ["company", "position", "tech_stack"],
    numeric: [],
    fixed: () => ({}),
  },
};

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply({ ok: false, error: "érvénytelen kérés." });
  }
  // Spam trap: the hidden "website" field is only filled in by bots. Pretend success.
  if (text(data.website)) return reply({ ok: true });

  const form = FORMS[text(data.form) || "painpoint"];
  if (!form) return reply({ ok: false, error: "ismeretlen űrlap." });

  if (form.fields.every(key => !text(data[key]))) return reply({ ok: false, error: "üres űrlap." });
  for (const key of form.numeric) {
    const v = text(data[key]);
    if (v && !(Number(v) >= 0)) return reply({ ok: false, error: "érvénytelen szám (" + key + ")." });
  }

  // Only the form's own fields are taken from the sender.
  const row = form.fixed();
  for (const key of form.fields) row[key] = data[key];

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    getSheet(form).appendRow(form.columns.map(key => {
      if (key === "submitted_at") return new Date();
      const v = text(row[key]);
      if (form.numeric.indexOf(key) >= 0) return v === "" ? "" : Number(v);
      return safe(v);
    }));
  } finally {
    lock.releaseLock();
  }
  return reply({ ok: true });
}

// Run once from the Apps Script editor after deploying: it triggers Google's permission
// prompt (needed before the web app can write) and creates both tabs with their headers.
function setup() {
  for (const key in FORMS) getSheet(FORMS[key]);
}

function getSheet(form) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName(form.sheet) || book.insertSheet(form.sheet);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(form.columns);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Trimmed string, capped in length.
function text(v) {
  return v === undefined || v === null ? "" : String(v).trim().slice(0, MAX_LENGTH);
}

// Stops text that starts with = + - @ from being read as a spreadsheet formula.
function safe(v) {
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
