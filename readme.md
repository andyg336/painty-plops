# Painty Plops 2026

A static gallery, voting and results site for our hobby group's painting competition.

- Main site / 2026: [andyg336.github.io/plops-25/](https://andyg336.github.io/plops-25/)
- 2025 archive: [andyg336.github.io/plops-25/2025/](https://andyg336.github.io/plops-25/2025/)

The Pages address follows the existing GitHub repository name, so it still contains `plops-25`. There is no need to rename the repository each year. The address is derived from the repository remote; its live deployment has not been verified from this environment. The 2026 page and archive path will be available after these changes are published.

## 2026 setup

- [Submission form](https://docs.google.com/forms/d/e/1FAIpQLSeVY518ohI4yi140je-RCzBGa_YS5FZNw5oAXFy7t4G5ul0bw/viewform)
- [Entries folder](https://drive.google.com/drive/folders/1HvbeWHD8JhjE86EfK7LSCSPNOI-BA_j-?usp=drive_link)
- [Apps Script project previously used](https://script.google.com/d/1ymF9MaVFQ7inojixJKWMCleAYwYgfcniAtnqWU20dDJmKb977dROBxq_/edit?usp=sharing)

The main page is set to the **submissions** phase in `config.js`. It links to the new form, starts with an empty `entries.json`, and does not load the 2025 results. Names and vote counts are only shown in the results phase.

### Collect and publish entries

1. Check the submission form's title, questions, deadline and response destination for 2026. Test a submission using a participant account, including any file uploads. These Google settings have not been inspected or changed here.
2. In the entries folder, create **one immediate subfolder per entry**, named for the entrant. Put that entry's photos and optional GIF/video inside it. The script reads these subfolders, not files directly in the top-level folder. Form uploads are not automatically grouped into this structure by this project; organise them manually unless you add separate automation.
3. Share the gallery media so visitors can view it without your Google login. Check photos, GIFs and videos in a private browser window; do not assume the form's upload folder is publicly accessible. Keep response sheets and other private submission details separate from public gallery media.
4. Copy `Paint-Plops-Get-IDs.js` into Apps Script. Its folder ID already points to the 2026 entries folder. Run `generateEntriesJSON()` and authorise Drive access when prompted.
5. Copy the JSON array from the execution log into the root `entries.json`, replacing its contents. This is a manual export; the website does not scan Drive or sync form submissions itself. Supported files are JPG/JPEG/PNG/WebP photos, one GIF preview and one MP4/MOV/WebM video per entry. A preview or at least one photo is recommended for each entry.
6. Check the gallery locally, then commit and push the site changes to the branch configured for GitHub Pages.

**Freeze entry IDs before voting opens.** The script numbers entries in Drive's folder iteration order, which is not guaranteed to stay the same. Re-running it can assign different numbers. Once voting starts, keep the IDs in the published JSON fixed and edit entries manually if needed. The JSON includes entrant names, so names are readable in the public file even while hidden in the gallery.

### Open voting later

1. Create a **separate 2026 voting form** with options matching the published entry IDs (`Entry 1`, `Entry 2`, etc.). Choose the response limits/sign-in rules you want in Google Forms.
2. Use the form's **Get pre-filled link** action with `Entry 1` selected. In `config.js`, set `votingUrlPrefix` to the resulting URL up to and including the answer field's `=`; remove the sample answer. The site appends the appropriate entry value. Use the voting form's URL and field ID, rather than those of the submission form.
3. Set `phase` to `"voting"`. Test an entry's Vote button and a complete response before sharing the site.

### Close voting and show results

1. Close responses in the voting form itself. Changing the website does not close a Google Form.
2. Link voting responses to a new 2026 spreadsheet. The result reader expects the chosen entry in the **third column**, with values such as `Entry 1`. Keep this column order or update `processResults()` in `app.js`.
3. Publish only the sheet/range intended for public results as CSV and put that URL in `resultsCsvUrl` in `config.js`. A published CSV is public: exclude voter names, emails and other private fields. For example, use a separate export tab with two blank columns followed by the entry choice.
4. Set `phase` to `"results"`, verify the totals, then publish. Each response row counts as one vote; the site does not deduplicate or validate voters.

## Preserve 2025

`2025/` contains the original HTML, JavaScript, stylesheet and nine-entry JSON unchanged. Its relative paths keep it independent from the 2026 files.

- [Original entries folder](https://drive.google.com/drive/folders/1fhM2Msu8DYWc44G6TCmAvG5Wl7s1NyCe?usp=drive_link)
- [Original submission form](https://docs.google.com/forms/d/1t96bqlvgs60XNI87ODpb10FK_MZ66hKTcllBdyBM1Cw/)
- [Original voting form](https://docs.google.com/forms/d/1icKzbDqgVa5_dAW7qRca5gI-c9lzieohDQMSvgxb2w4)

The archive still loads its original media from Drive and its original published results CSV from Google Sheets. Keep those files, sharing settings and published sheet intact. It is a preserved copy of the site, not an offline snapshot of Google data.

## Preview and deploy

Run `python3 -m http.server 8000` from this directory, then open [2026 locally](http://localhost:8000/) or [2025 locally](http://localhost:8000/2025/). Use an HTTP server because the app fetches JSON.

In the repository's **Settings → Pages**, check the publishing branch/folder or existing Actions workflow. Publish the repository root, including `2025/`. No build step is needed. Committing and pushing to the configured publishing branch makes both years available at the URLs above.
