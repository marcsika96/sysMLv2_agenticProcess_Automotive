/** @OnlyCurrentDoc */  // Asks only for access to this one spreadsheet, not all of the owner's files.
// Google Apps Script: receives entries from the two forms in dashboard.html and appends
// them as rows to the spreadsheet this script is bound to, one tab per form.
// Setup: see SETUP.md. Deploy as a web app (Execute as: Me, Who has access: Anyone).
//
// The page sends a "form" field naming which form it came from. Entries without it are
// treated as pain points (older page versions).

// Every value is stored as text, at most 50 000 characters: the most a Google Sheets cell holds.
const MAX_LENGTH = 50000;

const FORMS = {
  // Pain points. All fields are free text, the hours too.
  painpoint: {
    sheet: "Submissions",
    columns: ["pain_id", "interview_id", "process", "process_step", "missing_input",
      "delivery_recommendation", "affected_people", "hours_monthly", "hours_monthly_company", "evidence_basis", "source_ref",
      "data_status", "submitted_at"],
    // Fields the form sends. None is required, but an entry with all of them empty is rejected.
    fields: ["process", "process_step", "missing_input", "delivery_recommendation", "affected_people", "hours_monthly", "hours_monthly_company"],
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

  // Only the form's own fields are taken from the sender.
  const row = form.fixed();
  for (const key of form.fields) row[key] = data[key];

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    getSheet(form).appendRow(form.columns.map(key => {
      if (key === "submitted_at") return new Date();
      return asText(text(row[key]));
    }));
  } finally {
    lock.releaseLock();
  }
  return reply({ ok: true });
}

// GET: how many painpoints and tech stacks were sent so far, shown next to the page's buttons.
// Only the two counts leave the sheet, never any contents.
function doGet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const count = form => { const sheet = book.getSheetByName(form.sheet); return sheet ? Math.max(0, sheet.getLastRow() - 1) : 0; };
  return reply({ ok: true, painpoints: count(FORMS.painpoint), techstacks: count(FORMS.techstack) });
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

// The leading apostrophe makes Sheets keep the value exactly as typed: never a number,
// date or formula (so "=..." can't run). It is not part of the cell's value and isn't shown.
function asText(v) {
  return v === "" ? "" : "'" + v;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
