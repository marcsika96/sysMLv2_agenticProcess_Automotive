# Setting up the dashboard

The dashboard is a static page on GitHub Pages. The page has two forms: pain points, and tech stack (company, position, tools; the README’s preliminary step). Entries from both go to a private Google Sheet through a small Google Apps Script ([submissions.gs](submissions.gs)): pain points to the **Submissions** tab, tech stack answers to the **TechStack** tab. The script creates both tabs itself. The public ranking shows only [painpoints.csv](painpoints.csv), which you fill by hand from reviewed and anonymised entries.

## 1. Create the private sheet and the script

1. Create a new Google Sheet, for example "Pain-point submissions". Only you have access to it.
2. In the sheet, open **Extensions > Apps Script**.
3. Replace the contents of `Code.gs` with the contents of [submissions.gs](submissions.gs), then save.
4. Click **Deploy > New deployment**. Under **Select type**, choose **Web app**.
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Click **Deploy** and allow the permissions it asks for. The script only writes to this one sheet.
6. Copy the **Web app URL**. It ends in `/exec`.

"Anyone" only means anyone can *send* an entry to the script. Nobody but you can read the sheet.

## 2. Connect the page

In [dashboard.html](dashboard.html), paste the URL into this line:

```js
const SUBMIT_URL = "https://script.google.com/macros/s/.../exec";
```

Open the page, send a test entry with each form and check that a row appears in the **Submissions** and the **TechStack** tab. Then delete the test rows.

If you change the script later, deploy it with **Deploy > Manage deployments > Edit > Version: New version**. This keeps the same URL.

### Current setup (done with clasp)

The sheet "Painpoint submissions" and its script were created with Google’s `clasp` tool. `appsscript.json` holds the web-app settings (runs as the owner, anyone may send), `.claspignore` makes sure only `submissions.gs` and `appsscript.json` are uploaded, and `.clasp.json` (the script ID) is git-ignored. To update the script from this folder, keeping the same URL:

```bash
npx @google/clasp push
npx @google/clasp update-deployment AKfycbyrmh4nZ6MqqcMU2crxLbL8-dvbxRKaAGpUnJr_LF88EeaTttCf_RGpjsDof9Sy_A3buw
```

On Windows, run these from a path with an uppercase drive letter (`C:...`); with `c:...` clasp wrongly reports the folder as a symlink. The first time, log in with `npx @google/clasp login`.

## 3. Publish on GitHub Pages

1. In the repository on GitHub, open **Settings > Pages**. Under **Source**, choose **GitHub Actions**. (Done: Pages is on for this repository.)
2. Push to `main`. The workflow [.github/workflows/pages.yml](../.github/workflows/pages.yml) publishes only `dashboard.html` (as `index.html`) and `painpoints.csv`. The rest of the repository is not published.
3. The page is at https://marcsika96.github.io/sysMLv2_agenticProcess_Automotive/.

The repository is public, so everything committed is readable on GitHub. Keep submissions and company names in the private Google Sheet only; never commit them.

## 4. Adding reviewed entries to the ranking

1. In the sheet, review new rows and remove anything confidential, such as company, project, product or personal names.
2. Copy the rows you want to publish into [painpoints.csv](painpoints.csv). Leave out the last column, `submitted_at`. **File > Download > Comma-separated values** gives you the sheet as CSV.
3. Paste the same content into the `<script id="embeddedCsv">` block in `dashboard.html`, so the page also works when opened as a local file.
4. Commit and push. The workflow republishes the page.
