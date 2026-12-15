# AGENTS.md

Workspace instructions for **Ravi N. Murthy — Executive Technical Profile & Resume Dashboard**.

## Project Overview

A standalone, zero-build, zero-dependency static web application (`HTML5`, `CSS3`, vanilla ES6 `JavaScript`) presenting an interactive Executive Technical Profile, Day-to-Day Operating Playbook, Print-Ready ATS Resume, and Private Job Search Dashboard.

## Repository Structure

| File | Role |
|---|---|
| `index.html` | Semantic markup for the sticky 4-tab command bar, 4 view sections (`#dashboard-view`, `#operations-view`, `#resume-view`, `#jobsearch-view`), and architecture deep-dive drawer. |
| `styles.css` | 12-column responsive bento grid, dark/light CSS custom properties (`data-theme="dark"` / `"light"`), component styles, and `@media print` ATS PDF stylesheet. |
| `profile-data.js` | External-safe single source of truth exposing `window.PROFILE_DATA` powering all public views. |
| `private-jobsearch.js` | Local-only, gitignored file exposing `window.PRIVATE_JOB_SEARCH` for the private Job Search tab. Never committed or deployed. |
| `app.js` | Zero-dependency IIFE controller for view switching, SVG competency radar, two-period org switcher, live `/` search highlighting, domain/company/status filters, drawer modal, clipboard copy, and theme persistence (`localStorage` key `rnm-theme`). |
| `.github/workflows/deploy-pages.yml` | GitHub Actions workflow deploying only public static assets to GitHub Pages (excludes `private-*.js`, `README.md`, `AGENTS.md`). |
| `Resume - Ravi N. Murthy.pdf` | Original PDF resume linked for direct download. |
| `README.md` | High-level documentation of views, source materials, and usage. |

## Architecture & Data Model

All dynamic content lives in `window.PROFILE_DATA` (`profile-data.js`) under these top-level keys:
- **Profile & Dashboard:** `personal`, `kpis`, `domains`, `competencies`, `orgPeriods`, `flagshipSystems`, `experience`, `techEcosystem`, `education`
- **Day-to-Day & Ops:** `typicalDay`, `handsOnVsDelegated`, `operatingRhythm`, `leadershipPrinciples`, `validationFunnel`, `modelPortfolio`, `homeLabTopology`
- **Private Workspace:** `window.PRIVATE_JOB_SEARCH` in local-only `private-jobsearch.js` (gitignored)

Editing metrics, roles, architectures, or job-search entries in `profile-data.js` automatically propagates across all views.

## Development & Verification

- **Run locally:** `python3 -m http.server 8765` and open `http://localhost:8765/` (or open `index.html` directly).
- **Syntax check after JS edits:**
  ```bash
  node --check profile-data.js && node --check app.js
  ```
- **Cache busting:** `index.html` loads `styles.css`, `profile-data.js`, `private-jobsearch.js`, and `app.js` with a version query string (currently `?v=2.4`). Bump the version suffix in `index.html` after making functional or styling changes so browsers pick up updates cleanly.

## Conventions & Guardrails

1. **Zero-Build, Zero-Dependency:** Do not introduce bundlers, npm build steps, or external JS/chart libraries. Keep everything pure HTML, CSS, and vanilla ES6 JS.
2. **XSS-Safe Rendering:** In `app.js`, pass all dynamic text injected into `innerHTML` through `escapeHtml()` or `highlightMatch()`.
3. **Privacy & Anonymization:**
   - External-facing views (`dashboard`, `operations`, `resume`) must never include internal colleague names, customer site names, internal release versions, or facility addresses.
   - Keep private job-search data strictly inside local-only `private-jobsearch.js` (`window.PRIVATE_JOB_SEARCH`, gitignored) and `#jobsearch-view`.
4. **Print Isolation:** Any new UI chrome or private section must carry the `.no-print` class (or be excluded in `@media print`) so printing produces only the clean single-column `#resume-view`.
5. **Theming:** Define new colors using CSS custom properties in both `:root` (dark default) and `[data-theme="light"]` in `styles.css` rather than hardcoding hex values.
