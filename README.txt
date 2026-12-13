DAILY TASK NOTES - put it online (free, GitHub Pages)
=====================================================
Your link: https://thatssameersingh.github.io/Daily-Task-Notes/

FILES (upload ALL of them, with index.html at the top level of the repo)
  index.html               the whole app (fonts and icons are inside it)
  manifest.webmanifest     lets people install it
  sw.js                    lets it open with no internet
  icon-192.png, icon-512.png, apple-touch-icon.png
  reviews-apps-script.gs   optional: collects reviews in a Google Sheet

1) PUBLISH
  Repo "Daily-Task-Notes" (public) > Add file > Upload files > drag all files >
  Commit. Then Settings > Pages > Deploy from a branch > main / (root).
  Wait a minute, then open the link above.

2) WORKS OFFLINE
  The first visit needs internet. After that the app opens with no connection.
  Nothing is loaded from other websites: fonts and icons are inside index.html.
  The only time the app talks to the internet is when someone sends a review
  (if you turn reviews on) or opens a link such as LinkedIn or WhatsApp.

3) UPDATING LATER
  Upload the new index.html. Also change the version in sw.js
  (daily-task-notes-v1 -> daily-task-notes-v2), otherwise people keep the old
  copy until their browser refreshes its cache.

4) REVIEWS (optional, free)
  a. New Google Sheet. Row 1: Time | Rating | Comment | Tasks | Done | Device
  b. Extensions > Apps Script. Paste reviews-apps-script.gs, Save.
  c. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
  d. Copy the Web app URL and paste it in index.html:  const REVIEW_URL='';
  Only stars, an optional comment and two counts are sent. Never task text.
  Asked once after a person finishes their first task, once more after 5
  finished tasks and a week if skipped, never after they send a review.

5) YOUR DETAILS (index.html, the DEV block)
  Name, LinkedIn, email and WhatsApp username (ThatsSameerSingh) are set.
  WhatsApp username links need the other person to have a WhatsApp version
  that supports usernames. If a link does not open a chat, put your phone
  number there instead, digits only with country code, e.g. '91XXXXXXXXXX'.

NOTE ON DATA
  Tasks live in each person's own browser storage. There is no server.
  Backup & restore (.json or .txt file) is how people move or save them.
