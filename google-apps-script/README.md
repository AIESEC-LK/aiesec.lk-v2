# Contact form → Google Sheet + email

The website's contact form posts to `/api/contact` (Next.js route), which forwards the
submission to a Google Apps Script web app. The script:

1. Appends the submission to a `Responses` tab in a Google Sheet.
2. Emails it to **srilanka@aiesec.net** (Reply-To is set to the sender's email).

The Apps Script URL and secret stay on the server and are never sent to the browser.

## 1. Create the Sheet and script

1. Sign in with the Google account that should own the responses (ideally an AIESEC
   account; emails are sent *from* this account).
2. Create a new Google Sheet, e.g. "aiesec.lk Contact Form Responses".
3. **Extensions → Apps Script**. Replace the contents of `Code.gs` with
   [`contact-form.gs`](./contact-form.gs) and save.

## 2. Set the shared secret

1. Generate a random string, e.g. `openssl rand -hex 32`.
2. In the Apps Script editor: **Project Settings (gear) → Script Properties → Add
   script property** — name `CONTACT_FORM_SECRET`, value = the random string.

## 3. Authorize

Select the `setup` function in the toolbar and click **Run**. Approve the Sheets and
Gmail permissions. This also creates the `Responses` tab with headers.

## 4. Deploy as a web app

1. **Deploy → New deployment → Select type: Web app**.
2. Execute as: **Me**. Who has access: **Anyone**.
3. Deploy and copy the **Web app URL** (ends in `/exec`).

> When you change the script later, use **Deploy → Manage deployments → Edit → New
> version** so the URL stays the same.

## 5. Configure the website

Set two environment variables for the Next.js server:

| Variable                  | Value                         |
| ------------------------- | ----------------------------- |
| `CONTACT_FORM_SCRIPT_URL` | The web app `/exec` URL       |
| `CONTACT_FORM_SECRET`     | Same value as step 2          |

- **Local dev:** put them in `.env.local`.
- **Production / test:** add them as GitHub Actions repository secrets with the same
  names. The deploy workflows export them and `deploy.sh` passes them into the
  container with `docker run -e`. Make sure the `deploy.sh` copy on the server (in
  `SCRIPTS_PATH`) is updated to this version.

## Notes

- Consumer Gmail accounts can send ~100 emails/day via Apps Script; Google Workspace
  accounts ~1,500/day. Responses are always saved to the sheet even if you hit the limit
  (the email step would fail and the user sees an error, but the row is already saved).
- A hidden honeypot field drops basic bot submissions before they reach the script.
