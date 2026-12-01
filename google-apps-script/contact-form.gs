/**
 * AIESEC in Sri Lanka — Contact form handler (Google Apps Script)
 *
 * Receives contact form submissions from the website's /api/contact route,
 * appends them to a Google Sheet and emails them to the national inbox.
 *
 * Setup: see google-apps-script/README.md
 */

const RECIPIENT_EMAIL = "srilanka@aiesec.net";
const SHEET_NAME = "Responses";
const HEADERS = ["Timestamp", "Name", "Email", "Subject", "Message"];
const MAX_LENGTHS = { name: 200, email: 320, subject: 300, message: 5000 };

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    // Shared secret check (set CONTACT_FORM_SECRET in Script Properties).
    const secret =
      PropertiesService.getScriptProperties().getProperty("CONTACT_FORM_SECRET");
    if (secret && body.secret !== secret) {
      return json_({ ok: false, error: "Unauthorized" });
    }

    const data = {
      name: clean_(body.name, MAX_LENGTHS.name),
      email: clean_(body.email, MAX_LENGTHS.email),
      subject: clean_(body.subject, MAX_LENGTHS.subject),
      message: clean_(body.message, MAX_LENGTHS.message),
    };

    if (!data.name || !data.email || !data.subject || !data.message) {
      return json_({ ok: false, error: "All fields are required" });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      return json_({ ok: false, error: "Invalid email address" });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      getSheet_().appendRow([
        new Date(),
        // Prefix with ' so values starting with = + - @ are not run as formulas.
        safeCell_(data.name),
        safeCell_(data.email),
        safeCell_(data.subject),
        safeCell_(data.message),
      ]);
    } finally {
      lock.releaseLock();
    }

    sendEmail_(data);

    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: "Server error" });
  }
}

function sendEmail_(data) {
  const plain =
    "New message from the aiesec.lk contact form\n\n" +
    "Name: " + data.name + "\n" +
    "Email: " + data.email + "\n" +
    "Subject: " + data.subject + "\n\n" +
    data.message;

  const html =
    "<p><strong>New message from the aiesec.lk contact form</strong></p>" +
    "<table cellpadding='4'>" +
    "<tr><td><b>Name</b></td><td>" + escape_(data.name) + "</td></tr>" +
    "<tr><td><b>Email</b></td><td>" + escape_(data.email) + "</td></tr>" +
    "<tr><td><b>Subject</b></td><td>" + escape_(data.subject) + "</td></tr>" +
    "</table>" +
    "<p style='white-space:pre-wrap'>" + escape_(data.message) + "</p>";

  MailApp.sendEmail({
    to: RECIPIENT_EMAIL,
    replyTo: data.email,
    name: "aiesec.lk Contact Form",
    subject: "[Website Contact] " + data.subject,
    body: plain,
    htmlBody: html,
  });
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sheet;
}

function clean_(value, max) {
  return String(value == null ? "" : value).trim().slice(0, max);
}

function safeCell_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function escape_(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/** Run once from the editor to authorize Sheets + Mail and create the header row. */
function setup() {
  getSheet_();
  console.log("Sheet ready. Remaining daily email quota: " + MailApp.getRemainingDailyQuota());
}
