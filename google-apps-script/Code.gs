/**
 * Sheila & Jeremy wedding: RSVP collector + reminder emails.
 *
 * Lives inside the Google Sheet (Extensions → Apps Script). See README.md in this folder.
 *   - doPost(): the website's RSVP form sends replies here; they're saved to the "RSVPs" tab.
 *   - dailyReminderCheck(): runs every morning; on the dates in REMINDER_DATES it emails every
 *     guest on the "Guest List" tab whose email has no RSVP yet.
 */

// ---------- Settings: edit these ----------
const COUPLE_NAMES = "Sheila & Jeremy";
const SITE_URL = "https://jeremyandsheilasayido.com";
const RSVP_URL = SITE_URL + "/rsvp/";
const RSVP_DEADLINE = "2027-04-24"; // keep in sync with src/lib/wedding.ts
const REMINDER_DATES = ["2027-03-27", "2027-04-17"]; // yyyy-mm-dd, sent around 10am Eastern
// Who gets an email each time someone RSVPs (comma-separated). Leave "" to turn off.
const NOTIFY_EMAILS = "";
// ------------------------------------------

const RSVP_SHEET = "RSVPs";
const GUEST_SHEET = "Guest List";
const RSVP_HEADERS = ["Received", "Name", "Email", "Phone", "Attending", "Meal", "Dietary", "Song request",
  "Plus-one name", "Plus-one meal", "Plus-one dietary", "Note to the couple", "Times updated"];
const GUEST_HEADERS = ["Name", "Email", "Plus-one allowed? (yes/no)", "RSVP status", "Last reminder sent", "Reminders sent"];
const TZ = "America/New_York";

/** Run once from the Apps Script editor: creates the tabs and the daily reminder trigger. */
function setup() {
  const ss = SpreadsheetApp.getActive();
  ensureSheet_(ss, RSVP_SHEET, RSVP_HEADERS);
  const guests = ensureSheet_(ss, GUEST_SHEET, GUEST_HEADERS);
  // Live status column: looks up each guest's email on the RSVPs tab.
  guests.getRange("D2").setFormula(
    '=ARRAYFORMULA(IF(B2:B="", "", IFERROR(VLOOKUP(LOWER(TRIM(B2:B)), {LOWER(TRIM(RSVPs!C2:C)), RSVPs!E2:E}, 2, FALSE), "No reply yet")))'
  );
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === "dailyReminderCheck")
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("dailyReminderCheck").timeBased().atHour(10).everyDays(1).inTimezone(TZ).create();
  return "Setup complete";
}

function ensureSheet_(ss, name, headers) {
  const sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
  sheet.setFrozenRows(1);
  return sheet;
}

/** Health check: opening the web app URL in a browser shows this. */
function doGet() {
  return json_({ ok: true, message: "RSVP service is running." });
}

/** Receives an RSVP from the website. */
function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, message: "Invalid reply." });
  }
  // Spam trap: real guests never see or fill the hidden "website" field.
  if (data.website) return json_({ ok: true });

  const clean = (v, max) => String(v == null ? "" : v).trim().slice(0, max);
  const name = clean(data.name, 120);
  const email = clean(data.email, 254).toLowerCase();
  if (!name) return json_({ ok: false, errors: { name: "Please enter your full name." } });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json_({ ok: false, errors: { email: "Please enter a valid email address." } });
  }
  if (data.attending !== true && data.attending !== false) {
    return json_({ ok: false, errors: { attending: "Please choose whether you’ll attend." } });
  }

  const guest = data.attending && data.guest ? data.guest : null;
  const row = [
    new Date(), name, email, clean(data.phone, 40),
    data.attending ? "Yes" : "No",
    data.attending ? clean(data.meal, 80) : "",
    data.attending ? clean(data.dietary, 1000) : "",
    data.attending ? clean(data.song, 200) : "",
    guest ? clean(guest.name, 120) : "",
    guest ? clean(guest.meal, 80) : "",
    guest ? clean(guest.dietary, 1000) : "",
    clean(data.note, 2000),
  ];

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sheet = SpreadsheetApp.getActive().getSheetByName(RSVP_SHEET);
    // If this email already replied, update that row instead of adding a duplicate.
    const last = sheet.getLastRow();
    const emails = last > 1 ? sheet.getRange(2, 3, last - 1, 1).getValues().map(r => String(r[0]).toLowerCase()) : [];
    const existing = emails.indexOf(email);
    if (existing >= 0) {
      const r = existing + 2;
      const updates = Number(sheet.getRange(r, 13).getValue() || 0) + 1;
      sheet.getRange(r, 1, 1, 13).setValues([row.concat(updates)]);
    } else {
      sheet.appendRow(row.concat(0));
    }
  } finally {
    lock.releaseLock();
  }

  if (NOTIFY_EMAILS) {
    const who = guest && guest.name ? `${name} + ${clean(guest.name, 120)}` : name;
    MailApp.sendEmail(NOTIFY_EMAILS, `RSVP: ${who} — ${data.attending ? "attending" : "not attending"}`,
      row.slice(1, 12).map((v, i) => `${RSVP_HEADERS[i + 1]}: ${v}`).join("\n"));
  }
  return json_({ ok: true });
}

/** Runs daily from the trigger; only sends on REMINDER_DATES. */
function dailyReminderCheck() {
  const today = Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd");
  if (REMINDER_DATES.indexOf(today) === -1 || today > RSVP_DEADLINE) return;
  sendReminders();
}

/** Emails everyone on the Guest List who hasn't RSVP'd. Safe to run by hand. */
function sendReminders() {
  const ss = SpreadsheetApp.getActive();
  const rsvps = ss.getSheetByName(RSVP_SHEET);
  const guests = ss.getSheetByName(GUEST_SHEET);
  const replied = new Set(
    rsvps.getLastRow() > 1
      ? rsvps.getRange(2, 3, rsvps.getLastRow() - 1, 1).getValues().map(r => String(r[0]).trim().toLowerCase())
      : []
  );
  if (guests.getLastRow() < 2) return "No guests on the Guest List yet.";
  const rows = guests.getRange(2, 1, guests.getLastRow() - 1, 6).getValues();
  const today = Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd");
  const deadline = Utilities.formatDate(new Date(RSVP_DEADLINE + "T12:00:00"), TZ, "MMMM d, yyyy");
  let sent = 0;

  rows.forEach((g, i) => {
    const name = String(g[0]).trim();
    const email = String(g[1]).trim().toLowerCase();
    const lastSent = g[4] ? Utilities.formatDate(new Date(g[4]), TZ, "yyyy-MM-dd") : "";
    if (!email || replied.has(email) || lastSent === today) return;
    if (MailApp.getRemainingDailyQuota() < 1) return;

    const first = name.split(/\s+/)[0] || "friend";
    const html =
      `<div style="font-family:Georgia,serif;color:#3f4b28;max-width:520px;margin:auto;text-align:center;padding:24px;background:#fbf6ec;border:1px solid #c9a96e">` +
      `<p style="letter-spacing:.3em;font-size:12px;margin:0 0 8px">KINDLY REPLY</p>` +
      `<h1 style="font-weight:normal;font-style:italic;font-size:30px;margin:0 0 16px">${COUPLE_NAMES}</h1>` +
      `<p style="font-size:16px;line-height:1.6">Dear ${first},<br>We’d love to know if you can celebrate with us on ` +
      `<b>Saturday, June 5, 2027</b>. Please send your RSVP by <b>${deadline}</b>.</p>` +
      `<p style="margin:24px 0"><a href="${RSVP_URL}" style="background:#3f4b28;color:#fbf6ec;padding:12px 28px;text-decoration:none;letter-spacing:.2em;font-size:13px">RSVP NOW</a></p>` +
      `<p style="font-size:13px;color:#6b6b5a">Please RSVP with this email address (${email}) so we know you’ve replied.</p></div>`;
    MailApp.sendEmail({
      to: email,
      subject: `Kindly reply by ${deadline} · ${COUPLE_NAMES}`,
      name: COUPLE_NAMES,
      htmlBody: html,
      body: `Dear ${first}, please RSVP for ${COUPLE_NAMES}'s wedding by ${deadline}: ${RSVP_URL}`,
    });
    guests.getRange(i + 2, 5, 1, 2).setValues([[new Date(), Number(g[5] || 0) + 1]]);
    sent++;
  });
  return `Sent ${sent} reminder(s).`;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
