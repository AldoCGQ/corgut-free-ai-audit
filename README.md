# Corgut Free AI Audit

Landing page for **Corgut** built around one idea: AI can ship a product fast, but somebody still has to test it.

**Your AI wrote the code. We find what it broke.**

## What it does

- **Free AI Audit (main hook):** the visitor pastes a product URL and gets an instant basic incident report. The audit runs 100% in the browser, with no backend and no cost:
  - Real client-side checks: HTTPS, whether the site responds and approximate response time, favicon, and HTML reading when the site allows cross-origin access (title, meta description, mobile viewport, language, image alt text, form labels, heading structure).
  - Anything the browser cannot measure is shown in a clearly labeled example analysis section. Nothing is presented as a real measurement when it was not measured.
  - The visitor leaves an email to receive the full report (demo flow: validates and confirms on screen, stores nothing).
  - One-click PDF report download, generated in the browser (with a plain-text fallback if the PDF library fails to load).
- **48-Hour Pilot:** an express paid QA pilot offer with a visual timeline.
- **Call to action:** free consultation and direct contact through a shared contact pop up form.
- **Services and team:** placeholder content (John Doe, Jane Doe, Sam Doe) ready to replace with real profiles.
- **FAQ** and quick navigation in the header with active section highlighting.

## Tech

- TypeScript (strict mode) compiled to native ES modules. No framework, no bundler.
- Plain CSS with design tokens, responsive for web and mobile.
- No backend, no paid APIs. The only external dependency at runtime is the jsPDF CDN build used to generate the PDF report in the browser.

## Project structure

```
.
├── index.html          # Page structure only; links the CSS and the compiled JS
├── css/
│   └── styles.css      # All styling (design tokens, layout, responsive)
├── src/                # TypeScript source
│   ├── main.ts         # Entry point: ticker, footer year, module init
│   ├── audit.ts        # Audit engine: the real browser checks + scoring
│   ├── audit-form.ts   # Audit console wiring: form, run log, email capture
│   ├── report-view.ts  # Renders the report (score ring, verdict, checks)
│   ├── report.ts       # PDF / text report download
│   ├── contact.ts      # Shared contact modal for every call to action
│   ├── nav.ts          # Header quick navigation + active section spy
│   ├── types.ts        # Shared types (checks, report, jsPDF surface)
│   ├── dom.ts          # Typed DOM lookup helper
│   └── validation.ts   # Shared email validation
├── dist/               # Compiled JavaScript (committed, see below)
├── tsconfig.json       # Strict TypeScript configuration
└── package.json        # build / watch / typecheck / serve scripts
```

The audit engine (`src/audit.ts`) is decoupled from the DOM: it reports progress through a small logger interface, so the checks can be unit-tested or reused server-side later without touching the UI.

## Run it locally

Requires Node.js (for the TypeScript compiler) and Python 3 (for the static server), or any static file server you prefer.

```bash
npm install        # installs TypeScript (dev dependency only)
npm run build      # compiles src/ to dist/
npm run serve      # serves the folder at http://localhost:8000
```

Or in one step: `npm run dev` (build + serve). While editing, `npm run watch` recompiles on every change; refresh the browser to see it. `npm run typecheck` verifies types without emitting files.

Note: because the compiled code uses native ES modules, opening `index.html` directly from disk (`file://`) will not load the JavaScript in most browsers. Serve the folder over HTTP instead, as above.

## Why `dist/` is committed

GitHub Pages serves this repository straight from the branch, with no build step. If the compiled JavaScript were git-ignored, the published page would load without its scripts. So `dist/` is versioned on purpose: after changing anything in `src/`, run `npm run build` and commit the updated `dist/` together with the source change. The alternative, a CI workflow that builds and deploys on push, is a reasonable next step if the project grows; it is not required today.

## Production notes

Two paths to make the audit fully real:

1. **Without AI:** a small backend running PageSpeed Insights / Lighthouse plus Playwright for console errors, broken links and unresponsive flows. Cost per audit: near zero.
2. **With AI:** a model interprets the collected evidence and writes the report in business language, prioritizing defects by impact. Cost per audit: cents.

## Author

Aldair Corona (Corgut), QA Analyst moving into AI-assisted testing.
