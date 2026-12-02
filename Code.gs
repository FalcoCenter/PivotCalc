/**
 * قالب اختياري للربط المستقبلي مع Google Sheets.
 * لا يعمل تلقائيًا مع نسخة الويب الحالية.
 *
 * الإعداد:
 * 1) أنشئ Google Sheet.
 * 2) من Extensions > Apps Script ألصق هذا الملف.
 * 3) أضف Script Property باسم SPREADSHEET_ID وضع معرّف الشيت.
 * 4) انشره كتطبيق ويب مع صلاحية وصول مناسبة، وراجع سياسة الخصوصية أولًا.
 *
 * لا ترسل بيانات شخصية دون إبلاغ المستخدم والحصول على موافقته.
 */
function doPost(e) {
  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const required = ["username", "deviceCount", "baseLitersPerSecond", "totalLitersPerSecond"];
    required.forEach(key => {
      if (payload[key] === undefined || payload[key] === null) {
        throw new Error("Missing field: " + key);
      }
    });

    const spreadsheetId = PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID");
    if (!spreadsheetId) throw new Error("Set SPREADSHEET_ID in Script Properties.");

    const ss = SpreadsheetApp.openById(spreadsheetId);
    const sheet = ss.getSheetByName("سجل الحسابات") || ss.insertSheet("سجل الحسابات");
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "التاريخ", "اسم المستخدم", "عدد الأجهزة",
        "الاستهلاك بدون فاقد (لتر/ث)", "الاستهلاك شامل الفاقد (لتر/ث)",
        "بدون فاقد (م³/ساعة)", "شامل الفاقد (م³/ساعة)", "تفاصيل الأجهزة"
      ]);
    }

    const base = Number(payload.baseLitersPerSecond);
    const total = Number(payload.totalLitersPerSecond);
    const count = Number(payload.deviceCount);
    if (![base, total, count].every(Number.isFinite) || base < 0 || total < base || count < 1) {
      throw new Error("Invalid calculation values.");
    }

    sheet.appendRow([
      new Date(), String(payload.username).slice(0, 70), count,
      base, total, base * 3.6, total * 3.6,
      JSON.stringify(payload.pivots || [])
    ]);

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err.message || err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
