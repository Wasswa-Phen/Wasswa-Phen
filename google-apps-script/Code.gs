/**
 * PHENY Portfolio — Google Apps Script Email Submission Handler (v2)
 * Delivers both General Inquiries and Scoped Project Briefs directly to wasswastephen24@gmail.com.
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var payload = parseRequestPayload_(e);

    var type = cleanField_(payload.type) || "inquiry";
    var name = cleanField_(payload.name);
    var email = cleanField_(payload.email);
    var phone = cleanField_(payload.phone);
    var service = cleanField_(payload.service);
    var budget = cleanField_(payload.budget);
    var timeline = cleanField_(payload.timeline);
    var scope = cleanField_(payload.details || payload.message);
    var submittedAt = cleanField_(payload.timestamp) || new Date().toUTCString();

    if (!name && !email && !scope) {
      return jsonResponse_({ result: "error", error: "Empty submission" });
    }

    var recipient = "wasswastephen24@gmail.com";
    var isProject = type === "project" || Boolean(phone || service || budget || timeline);

    var subject = isProject
      ? "Project Brief (" + (service || "General") + ") from " + (name || "Website Visitor")
      : "Portfolio Inquiry from " + (name || "Website Visitor");

    var lines = [
      "You received a new " + (isProject ? "Project Brief" : "Inquiry") + " from your PHENY Portfolio website:",
      "",
      "Full Name: " + (name || "Not provided"),
      "Email Address: " + (email || "Not provided")
    ];

    if (isProject) {
      lines.push("Phone / WhatsApp: " + (phone || "Not provided"));
      lines.push("Service Needed: " + (service || "Not provided"));
      lines.push("Budget (UGX): " + (budget || "Not provided"));
      lines.push("Expected Timeline: " + (timeline || "Not provided"));
    }

    lines.push("Date: " + submittedAt);
    lines.push("");
    lines.push(isProject ? "Project Details & Scope:" : "Message:");
    lines.push(scope || "No message provided.");
    lines.push("");
    lines.push("--------------------------------------------------");
    lines.push("Reply directly to this email to contact " + (name || "the sender") + ".");
    lines.push("Sent securely via PHENY Portfolio Google Apps Script");

    var emailOptions = {
      to: recipient,
      subject: subject,
      body: lines.join("\n")
    };

    if (email && email.indexOf("@") !== -1) {
      emailOptions.replyTo = email;
    }

    MailApp.sendEmail(emailOptions);

    return jsonResponse_({ result: "success" });
  } catch (error) {
    return jsonResponse_({ result: "error", error: error.toString() });
  } finally {
    lock.releaseLock();
  }
}

function parseRequestPayload_(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents) || {};
    } catch (err) {
      return (e && e.parameter) || {};
    }
  }
  return (e && e.parameter) || {};
}

function cleanField_(value) {
  return value ? String(value).trim() : "";
}

function jsonResponse_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
