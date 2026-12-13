MY NOTES - publish as a free app
================================

FILES
  index.html               the app (everything is inside this one file)
  manifest.webmanifest     makes it installable
  sw.js                    lets it open offline
  icon-192.png, icon-512.png, apple-touch-icon.png
  reviews-apps-script.gs   collects reviews into a Google Sheet (optional)

1) PUBLISH FREE (pick one, about 2 minutes)
  A. Netlify Drop - easiest: go to app.netlify.com/drop, drag the whole
     "my-notes-app" folder onto the page. You get a public https link.
  B. GitHub Pages: create a public repo, upload all files, then
     Settings > Pages > Deploy from branch > main.
  C. Cloudflare Pages: Create project > Direct Upload > upload the folder.

  Share that link. On a phone: Android Chrome shows "Install app";
  iPhone Safari: Share > Add to Home Screen.

2) COLLECT REVIEWS FREE (Google Sheet, no server)
  a. Create a new Google Sheet. In row 1 type:
     Time | Rating | Comment | Tasks | Done | Device
  b. Extensions > Apps Script. Delete the sample code, paste in
     reviews-apps-script.gs, click Save.
  c. Deploy > New deployment > type "Web app".
     Execute as: Me.  Who has access: Anyone.  Click Deploy, allow access.
  d. Copy the Web app URL (starts with https://script.google.com/...).
  e. Open index.html in any text editor, find the line
         const REVIEW_URL='';
     and paste the URL between the quotes. Save and re-upload index.html.

  Reviews then appear as new rows in your sheet. Only the star rating, the
  optional comment, and two counts (tasks, finished tasks) are sent. Never
  the task text.
  The app asks once after a person finishes their first task, once more
  after 5 finished tasks and a week if they skipped, and never again after
  they send a review. A "Rate this app" link is always in View tasks.
  If you change the Apps Script later, redeploy: Deploy > Manage deployments
  > Edit > New version.

3) YOUR DETAILS
  Open index.html and find the block that starts with:  const DEV={
  - name, LinkedIn and email are already filled in.
  - WhatsApp: wa.me links need a PHONE NUMBER, not a username. Put your number
    with country code and digits only, e.g. whatsapp:'919876543210'.
    Until you do, the WhatsApp row stays hidden.

3b) SHARING
  Settings > Share this app opens the phone's share sheet with your app link.
  By default it uses the address the app is opened from. To force a specific
  link, set  const APP_URL='https://your-link';  in index.html.
  After someone sends a review, a "Share with a friend" button appears.

4) SYNC BETWEEN DEVICES
  Settings > Sync to another device. "Send as a file" opens the phone share
  sheet (WhatsApp, AirDrop, Nearby Share, email). "Show QR code" works for
  roughly 25 tasks, because a QR code can only hold a few KB. On the other
  device, scanning opens the app and offers Merge or Replace.

NOTE ON DATA
  Tasks are stored in each person's own browser (localStorage). There is no
  server, so nothing is uploaded. Use Backup & restore (.json / .txt file)
  to move tasks between devices.
