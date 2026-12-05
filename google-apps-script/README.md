# RSVP Google Sheet setup (one time, about 10 minutes)

RSVPs from the website are saved to a Google Sheet, and reminder emails go out from the
Gmail account that owns the sheet.

1. Create a new Google Sheet named **Sheila & Jeremy RSVPs** in the Google account that should
   send reminders. Share it with Sheila.
2. In the sheet: **Extensions → Apps Script**. Delete the sample code, paste in all of
   `Code.gs`, and click **Save**.
3. Edit the settings at the top of `Code.gs` if needed (for example, put both your emails in
   `NOTIFY_EMAILS` to get an email for every RSVP).
4. Choose the **setup** function in the toolbar's function menu and click **Run**. Approve the
   permissions Google asks for. It's your own script, so click "Advanced → Go to project" if
   Google warns you. This creates the **RSVPs** and **Guest List** tabs plus a daily
   reminder check.
5. **Deploy → New deployment → Select type: Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
   Click **Deploy**, then copy the **Web app URL** (it ends in `/exec`).
6. Paste that URL into `RSVP_ENDPOINT` in `src/lib/wedding.ts`, then commit and push. The
   site redeploys automatically.

## Guest List tab
Fill in **Name**, **Email** and **Plus-one allowed?** for each invited guest (one row per
invitation). The **RSVP status** column fills in automatically. Reminders only go to guests
whose email has no RSVP, on the dates in `REMINDER_DATES`.

To send reminders right now, run **sendReminders** from the Apps Script editor.

## After editing Code.gs
Deploy → **Manage deployments** → edit (pencil) → Version: **New version** → Deploy.
The Web app URL stays the same.
