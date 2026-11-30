# Google Apps Script Setup Guide for PHENY Portfolio Forms

This portfolio uses **Google Apps Script** (not EmailJS) as its serverless email backend, submitting JSON payloads via `POST` (`mode: "no-cors"`) from [src/lib/formSubmission.ts](src/lib/formSubmission.ts) to:

```text
https://script.google.com/macros/s/AKfycbyrB9bh0K9ZrwxAG4yKNEXuwapAk04Aa56mRMX_h6dCXZoP54LdEUwH1793dcue1Uw2/exec
```

---

## Fields Sent in Every Form Submission

From **Project Brief Details** (`/start-project`):
1. `name` — Full Name
2. `email` — Email Address
3. `phone` — Phone / WhatsApp
4. `service` — Service Needed
5. `budget` — Budget in UGX
6. `timeline` — Expected Timeline
7. `message` / `details` — Project Details & Scope

Plus metadata: `type` (`"project"` or `"inquiry"`) and `timestamp` (ISO date string).

> **Immediate backward compatibility:** Until you redeploy the updated `Code.gs` below, `src/lib/formSubmission.ts` also formats `phone`, `service`, `budget`, and `timeline` inside the `message` string for project briefs so all 7 fields arrive in your Gmail even with the v1 script. Once you update `Code.gs`, it reads `details` for the scope text and formats dedicated clean header rows with zero duplication.

---

## Updating Your Live Google Apps Script (`Code.gs`)

1. Open [script.google.com](https://script.google.com) signed in as **`wasswastephen24@gmail.com`**.
2. Open your **`PHENY Portfolio Contact Handler`** project.
3. Replace the contents of `Code.gs` with [google-apps-script/Code.gs](google-apps-script/Code.gs).
4. Press **Ctrl + S** to save.
5. Click **Deploy → Manage deployments → Edit (pencil icon)** on your active Web App deployment.
6. Under **Version**, select **New version**, keep:
   - **Execute as:** `Me (wasswastephen24@gmail.com)`
   - **Who has access:** `Anyone`
7. Click **Deploy** (reusing the existing `/exec` URL so no frontend URL change is needed).
