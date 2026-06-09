// ================================================================
// আপন বাজার — Google Apps Script (Gmail Only)
// ================================================================
// Setup:
// 1. script.google.com → New Project → এই code paste করো
// 2. RECIPIENT_EMAIL এ তোমার Gmail দাও
// 3. Deploy → New Deployment → Web App
//    Execute as: Me | Who has access: Anyone
// 4. Deploy URL টা তিনটা HTML এ APPS_SCRIPT_URL এ বসাও
// ================================================================

const RECIPIENT_EMAIL = "YOUR_EMAIL@gmail.com"; // ← তোমার Gmail এখানে

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    sendEmailNotification(data);
    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "OK" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function sendEmailNotification(data) {
  const orderDate = new Date().toLocaleString("bn-BD", { timeZone: "Asia/Dhaka" });
  const subject   = `🥭 নতুন অর্ডার! ${data.product} — ${data.name}`;

  const htmlBody = `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8">
<style>
  body{font-family:Arial,sans-serif;background:#f4f4f4;margin:0;padding:20px;}
  .card{background:white;border-radius:12px;max-width:520px;margin:0 auto;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,.1);}
  .header{background:linear-gradient(135deg,#0d4a1f,#1a6b32);padding:28px 32px;text-align:center;}
  .header h1{color:white;font-size:20px;margin:0 0 4px;}
  .header p{color:rgba(255,255,255,.7);font-size:12px;margin:0;}
  .badge{display:inline-block;background:#e8a020;color:#0d4a1f;padding:4px 14px;border-radius:20px;font-size:12px;font-weight:bold;margin-top:8px;}
  .body{padding:24px 32px;}
  .row{padding:10px 0;border-bottom:1px solid #f0f0f0;display:flex;}
  .row:last-of-type{border-bottom:none;}
  .lbl{font-size:13px;color:#888;min-width:120px;}
  .val{font-size:14px;color:#1a1a1a;font-weight:600;flex:1;}
  .total-box{background:#e8f5ec;border-radius:8px;padding:14px 16px;margin-top:16px;display:flex;justify-content:space-between;align-items:center;}
  .total-lbl{font-size:15px;color:#0d4a1f;font-weight:700;}
  .total-val{font-size:24px;color:#1a6b32;font-weight:900;}
  .footer{background:#fafafa;padding:14px 32px;text-align:center;font-size:11px;color:#bbb;border-top:1px solid #eee;}
</style>
</head>
<body>
<div class="card">
  <div class="header">
    <h1>🥭 নতুন অর্ডার এসেছে!</h1>
    <p>${orderDate}</p>
    <span class="badge">আপন বাজার</span>
  </div>
  <div class="body">
    <div class="row"><span class="lbl">👤 নাম</span><span class="val">${data.name}</span></div>
    <div class="row"><span class="lbl">📱 মোবাইল</span><span class="val">${data.phone}</span></div>
    <div class="row"><span class="lbl">📦 পণ্য</span><span class="val">${data.product}</span></div>
    <div class="row"><span class="lbl">🔢 পরিমাণ</span><span class="val">${data.qty} প্যাকেট</span></div>
    <div class="row"><span class="lbl">💳 পেমেন্ট</span><span class="val">${data.payment}</span></div>
    <div class="row"><span class="lbl">🏠 ঠিকানা</span><span class="val">${data.address}</span></div>
    ${data.note ? `<div class="row"><span class="lbl">📝 বার্তা</span><span class="val">${data.note}</span></div>` : ''}
    <div class="total-box">
      <span class="total-lbl">সর্বমোট</span>
      <span class="total-val">৳${Number(data.total).toLocaleString()}</span>
    </div>
  </div>
  <div class="footer">আপন বাজার অর্ডার সিস্টেম • Developed by Brain Machine AI</div>
</div>
</body>
</html>`;

  GmailApp.sendEmail(RECIPIENT_EMAIL, subject, "", { htmlBody: htmlBody });
}
