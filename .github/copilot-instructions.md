# Copilot instructions for sysMLv2_agenticProcess_Automotive

## Repository overview

This repository is a documentation-first research project centered on automotive enterprise system design using SysML v2 and AI-assisted process automation. It also contains one small, self-contained supporting tool: a static pain-point dashboard used for industry discovery (see below). The project is not a typical application repo with a runtime, package manager, or unit-test suite.

The important repo structure is intentionally small:

- `README.md`: English project overview, rationale, and roadmap.
- `raw_hun_README.md`: Hungarian translation of the same material.
- `.github/workflows/readme-translation-pair.yml`: CI guard that checks the English and Hungarian README files stay in sync.
- `pain_point_dashboard/`: static dashboard for collecting and visualising pain points of systems design engineers (details below).
- `not_needed/`: scratch area, git-ignored. Do not rely on it or add to it.

The core idea in this repo is to document a future state in which a central SysML v2 model replaces fragmented automotive tooling and acts as the source of truth for system design, review, and audit workflows.

## Pain-point dashboard (`pain_point_dashboard/`)

Purpose: support customer discovery. It turns interview and survey results about where systems design engineers in large automotive organisations lose time (change impact analysis, interface changes, RFQ and supplier processes, compliance evidence, tool synchronisation) into a ranked, anonymised overview, and lets practitioners contribute missing pain points.

Files:

- `dashboard.html`: single-file static page (vanilla HTML, CSS and JS, no dependencies, no build step). Opens by double-click.
- `painpoints_hypothetical.csv`: data file. All rows are currently **HYPOTHETICAL** (`data_status`), with illustrative numbers. The themes are grounded in published studies, referenced in `source_ref` (arXiv IDs). They are not interview results.

How it works:

- The CSV is embedded in `dashboard.html` (`<script id="embeddedCsv">`) so the page works from `file://`. When served over http it also re-reads the CSV file. A "Load CSV" button loads another file with the same columns.
- Priority score = occurrences per month x hours per participant x people involved x error cost (1-5). `person_hours_per_month` and `priority_score` are stored in the CSV and must stay consistent with this formula.
- Views: summary cards, ranked table (5 rows visible, scrollable, click a row for details), donut charts by lifecycle phase and by contributor role, and missing-input themes (`missing_input_theme`) as relative bars. Filters: company type and evidence basis.
- Contribute form: produces a CSV row (`CONTRIB` interview id, `CONTRIBUTED` status). It can copy it, download it or open a prefilled email (`CONTACT_EMAIL` constant in the script, currently empty). There is no backend. Contributions must be merged into the CSV manually.

Conventions for working on it:

- Keep the embedded CSV in `dashboard.html` identical to `painpoints_hypothetical.csv`. Update both together. The column order is defined by `CSV_COLUMNS` in the script.
- Never present hypothetical data as real findings. Keep the "HYPOTHETICAL DATA" banner until the dataset is replaced with real, anonymised interview data. Then update `data_status` and the banner.
- Confidentiality: store and publish only anonymised, aggregated data. No company, project, product or personal names.
- Keep it dependency-free and static. Avoid adding frameworks, build tooling or a backend unless the project explicitly decides to.
- Verify changes by opening the page in a browser. Check for console errors, that the filters, sorting, charts and contribute form still work, and that the CSV still parses.

## Build, test, and lint commands

There are currently no application build, lint, or unit-test commands configured in this repository. The dashboard needs no build; validate it manually in a browser (see the dashboard section).

The effective project-level validation is the GitHub Actions workflow in `.github/workflows/readme-translation-pair.yml`, which enforces that `README.md` and `raw_hun_README.md` change together in PRs.

Use this locally before submitting a documentation change:

```bash
git diff --name-only origin/main...HEAD
```

If you change either README file, ensure the other one is updated in the same patch. The workflow treats the pair as a single unit; a PR is invalid when only one of the two files changes.

There is no single-test command because there is no test framework in the repo yet.

## High-level architecture

This repo is intentionally document-centric rather than code-centric.

At a high level, the project is organized around a single narrative:

1. Automotive system design today is fragmented across outdated, non-interoperable engineering tools.
2. The proposed solution is to move toward a central SysML v2 model with common, version-controlled access.
3. AI agents would monitor enterprise artifacts (meetings, Jira comments, Confluence pages) and support architecture, feasibility, and review workflows built on that model.
4. The repository documents the underlying concept, the proposed methodology, and the deployment vision.

In practical terms, the architecture is less about modules and more about a process model for how an organization could create and maintain a central engineering source of truth. The CI workflow is the only actual automation in the repo today, and it enforces consistency between the English and Hungarian documentation.

## Key conventions

- Keep the English and Hungarian README versions synchronized. When one changes, update the other in the same commit or PR.
- Preserve the project narrative: this is a strategic systems-engineering proposal, not a generic software product README.
- Treat the repo as an artifact for research and process design; avoid adding application scaffolding or generic tooling unless the project expands beyond documentation. The pain-point dashboard is the one deliberate exception and must stay small and dependency-free.
- Prefer small, domain-accurate edits that stay aligned with the automotive/SysML v2 framing in the existing README content.
- When updating documentation, maintain parity in structure and meaning across both README files instead of translating only selected sections.

## Working expectations for future sessions

- If a change affects the project overview, roadmap, or methodology, review both README files together.
- If the repo grows into a real codebase, update this instruction file to reflect the authoritative build/test/lint workflow and the actual project architecture.
- If the dashboard's data, columns, scoring formula or hosting change (for example a backend for contributions), update the dashboard section of this file.
- Keep new contributions grounded in the repository's core domain: automotive system design, SysML v2, enterprise tooling integration, and AI-assisted engineering processes.
