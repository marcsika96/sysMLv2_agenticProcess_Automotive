# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## What this repo is

A documentation-first research project about automotive enterprise system design. The idea: replace fragmented, licensed modeling tools with version-controlled SysML v2 files as the single source of truth, which is argued to be ASPICE-compliant. AI agents then read everyday enterprise sources (meeting minutes, Jira comments, Confluence pages) to keep the model current and support engineers. It is a strategic proposal, not a software product. Keep edits grounded in that domain (automotive system design, SysML v2, enterprise tool integration, AI-assisted engineering processes). Don't add application scaffolding, frameworks or generic tooling.

There is no build, lint or test suite, so there is no single-test command. The only automation is two GitHub Actions workflows: the README translation check and the GitHub Pages publish (both described below).

## Layout and what ties it together

- `README.md` (English) and `raw_hun_README.md` (Hungarian) hold the same project plan: the problem, the target state and the roadmap (preliminary tool survey → Mapping: process steps where model-derivable information was missing → minimal system model and the views it must produce for users and auditors → agents that know the methodology and the SysML v2 API → deployment and data formats).
- `pain_point_dashboard/`: the one deliberate code artifact. It is the thesis data-collection site: a static page with two forms (tool survey and painpoint mapping), backed by a private Google Sheet (see below).
- `dashboard_copilot_session.txt`: transcript of the GitHub Copilot chat that first built the dashboard (history only; it describes an older schema). It is public like the rest of the repo.
- `.claude/skills/frontend-design/`: Anthropic's frontend-design skill, installed as a project skill; the dashboard's visual design follows it.
- `viewpoints/`: currently empty and untracked.
- `not_needed/`: git-ignored scratch area. Don't rely on it or add to it.

## README translation pair (enforced by CI)

`.github/workflows/readme-translation-pair.yml` fails a PR if only one of `README.md` and `raw_hun_README.md` changed. Any edit to one must be mirrored in the other in the same commit or PR. Keep the structure and meaning the same across the whole file, not just in selected sections. To check locally:

```bash
git diff --name-only origin/main...HEAD
```

## Pain-point dashboard (`pain_point_dashboard/`)

This is the tool for the README's Mapping step. Each row is one process step where information was missing for a decision or for progress. Former systems-engineer colleagues fill it in from their own industrial experience. The form fields, in this order (the sheet columns follow it), are: `process`, `process_step` (the exact step: a meeting, a review…), `missing_input` (labelled "Milyen információ/view hiányzott"; it also covers the envisioned view), `delivery_recommendation` (how the information should reach people), `affected_people` (whose working time it directly affects, free text), `hours_monthly` (the contributor’s own hours) and `hours_monthly_company`. The owner wrote the form labels and placeholders; keep their wording. No field is required, on the page or in `submissions.gs`; only a completely empty entry is refused. Every field is free text, the hours too (no number input or number check), with `maxlength="50000"`, the most a Google Sheets cell holds; `MAX_LENGTH` in the script caps at the same value, and the script writes every value as text (apostrophe prefix), so Sheets never turns it into a number, date or formula. Role, company type, lifecycle phase, envisioned view (a separate field), consequence, workaround and the consent checkbox were removed on purpose.

- `dashboard.html` is one self-contained page: vanilla HTML, CSS and JS, with no dependencies and no build step. Open it directly in a browser.
- **No public data.** The public painpoint ranking ("Rangsor"), its embedded CSV, `painpoints.csv` and the demo `painpoints_hypothetical.csv` were removed on purpose. The page shows no submitted data; everything stays in the private sheet. Don't bring a ranking or table back unless asked.
- **Two forms, both private.** "Painpoint hozzáadása" (pain points) and "Tech stack megadása" (company, position, tech stack: the README’s preliminary step of listing the tools used by companies in Hungary that do system design, e.g. automotive, space, medical). `wireForm()` in the page sets up both. Each has one Send button that POSTs its fields plus `form` (`painpoint` or `techstack`) as JSON (plain-text body, so the browser sends no CORS preflight) to `SUBMIT_URL`. That is a Google Apps Script web app (`submissions.gs`, bound to the owner’s private Google Sheet). `FORMS` in the script maps each form to its tab (`Submissions`, `TechStack`), columns and fields, and only those fields are taken from the sender. Keep the field lists in the page and in `FORMS` identical.
  - Tech stack answers include company names. The owner promises (in the field placeholder) that company names are not used in any result, only to tell the industry (automotive, space, medical). Never show or publish them; only anonymised pain points may appear in the thesis.
  - The script sets `pain_id`, `interview_id` (`CONTRIB`), `evidence_basis` (`Practitioner-contributed`), `source_ref`, `data_status` (`CONTRIBUTED`) and `submitted_at` itself.
  - **Counters.** Beside each request button the page shows how many entries were sent so far: "eddig beadott tech stackek" and "eddig beadott painpointok", each with a number. They come from `doGet` in the script (a GET to `SUBMIT_URL`), which returns only the row counts of the `Submissions` and `TechStack` tabs (`painpoints`, `techstacks`), never contents. The counts include unreviewed rows. The page reloads them after either form is sent; a count that can't be read stays hidden.
  - It drops entries where the hidden `website` spam-trap field is filled, and prefixes text starting with `=+-@` so it can't run as a formula.
  - **Live backend.** The Sheet "Painpoint submissions" (owner's Google account) has the bound script, deployed as a web app with Google's `clasp` tool; `SUBMIT_URL` holds its `/exec` address. `appsscript.json` sets the web app to run as the owner and accept anonymous senders; `@OnlyCurrentDoc` limits the script to this one spreadsheet; `setup()` (run once in the editor) grants permission and creates both tabs. `.claspignore` uploads only `submissions.gs` and `appsscript.json`; `.clasp.json` (script ID) is git-ignored.
  - To change the script: `npx @google/clasp push`, then `npx @google/clasp update-deployment <deployment id from SETUP.md>`, which keeps the URL. A new deployment would get a new URL and need `SUBMIT_URL` updated. On Windows run clasp from a path with an uppercase drive letter (`C:...`); with `c:...` it wrongly reports a symlink.
  - Setup and update steps are in `pain_point_dashboard/SETUP.md`.
- **Hosting.** GitHub Pages via `.github/workflows/pages.yml`. Live at https://marcsika96.github.io/sysMLv2_agenticProcess_Automotive/. It publishes only `dashboard.html` (as `index.html`), so the site serves nothing else. The repository itself is public, so everything committed (including `submissions.gs`) is readable on GitHub; never commit submissions, the Google Sheet contents or company names from the tech stack form. Don't switch Pages to "deploy from branch", and don't add files to the published set without a reason.
- **Visual design** follows the project skill `.claude/skills/frontend-design` (from anthropics/skills).
  - The look is a drafting sheet: graphite text and lines on cool grey, and one "redline" red reserved for the actions (both request buttons look the same, as do the Send buttons) and warnings. No frames or tabs (removed on purpose).
  - **Terminology:** call a pain-point entry "painpoint" everywhere on the page (Hungarian endings: painpointok, painpointot, painpointhoz…), never "bejegyzés". Messages shared with the tech stack form avoid the noun.
  - **The page is in Hungarian**, using the informal "te" form because it addresses former colleagues. It opens with the title "Kérlek, segíts a szakdolgozatomban!", the thesis goal, then two requests, each a paragraph with its button beside it, in this order: the tool survey (the README’s preliminary step) with "Tech stack megadása", then the mapping collection with "Painpoint hozzáadása". The owner wrote these paragraphs; keep their wording. Error messages in `submissions.gs` are Hungarian too, because the page shows them.
  - Stored codes stay in English in the sheet: evidence basis and status codes.
  - The typeface is Bahnschrift (DIN), a local font, so the page needs no web-font requests. The title is the one bold element: Bahnschrift SemiCondensed bold at 48px, like drawing title-block lettering. Everything else stays quiet.
  - Each request button sits right after its paragraph (fixed 230px column, equal widths), not pushed to the far edge.
  - Keep these choices when changing the page.
- Confidentiality: only anonymised data on the page and in the repo. No company, project, product or personal names.
- Check changes by opening the page in a browser. Look for console errors, and confirm that both forms still work (test Send with a stubbed `fetch`; to check the live script, send an empty form, which it refuses without writing anything; never write fake rows to the real sheet). After a push, the site takes about a minute to republish and browsers may keep the old page for up to 10 minutes (`max-age=600`); reload with Ctrl+F5 before concluding a change is missing.
