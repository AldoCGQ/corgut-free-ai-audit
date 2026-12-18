# Corgut Free AI Audit

**Concept and design by Aldair Corona** — QA Analyst | Functional Testing, AI-assisted testing.
Corgut is my personal brand. This repository is a working case study of a product concept I
ideated and built: use a free QA audit as the lead generation hook for selling QA services
to teams that build with AI.

**Your AI wrote the code. We find what it broke.**

Live demo: https://aldocgq.github.io/corgut-free-ai-audit/

## The concept

### The problem

AI also needs testing. Teams now ship products built with AI in a weekend: the result looks
finished, but broken flows, missing labels, dead links and unsafe fallbacks ship with it,
because generating code got fast and testing it did not. The sites AI builds have real
defects, and their owners usually find out from their users.

### The hook

Instead of asking for a sales call, the page gives value first. The visitor pastes a product
URL and gets a basic incident report in seconds. The audit runs 100% in the visitor's
browser, with no backend and no cost per audit, so the hook can run forever without a server
bill — and it proves the point on the visitor's own product, not on a slide.

What the audit actually does, honestly:

- **Real client-side checks:** HTTPS, whether the site responds and approximate response
  time, favicon, and HTML reading when the site allows cross-origin access (title, meta
  description, mobile viewport, language, image alt text, form labels, heading structure).
- **Clearly labeled sample analysis:** anything a browser cannot measure is shown in a
  section labeled as example analysis. Nothing is presented as a real measurement when it
  was not measured.
- **Email capture for the full report:** demo flow that validates and confirms on screen;
  it stores nothing.
- **One-click PDF report download,** generated in the browser, with a plain-text fallback
  if the PDF library fails to load.

### The model

The free audit is the top of the funnel. The paid next step is a **48-hour QA pilot**: an
express, fixed-scope engagement on the product's critical flows, ending in a prioritized
defect report with evidence and a go / no-go recommendation. Free consultation and direct
contact run through a shared contact modal. The services section shows what the pilot leads
into: AI output validation, manual and functional QA, API testing, accessibility reviews
and regression checks.

### What this project demonstrates

- **Product ideation:** a lead generation hook grounded in a real QA insight — AI-generated
  products ship untested — with a monetization path (free audit in, paid pilot out).
- **Execution:** concept, copy, design and build, in strict TypeScript with no framework,
  the audit engine decoupled from the UI so the checks can be unit-tested or reused
  server-side.
- **Honesty as a feature:** real measurements are separated from labeled sample analysis,
  in the product and in this README.

## Tech

- TypeScript (strict mode) compiled to native ES modules. No framework, no bundler.
- Plain CSS with design tokens, responsive for web and mobile, light and dark schemes.
- No backend, no paid APIs. The only external dependency at runtime is the jsPDF CDN build
  used to generate the PDF report in the browser.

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

The audit engine (`src/audit.ts`) is decoupled from the DOM: it reports progress through a
small logger interface, so the checks can be unit-tested or reused server-side later without
touching the UI.

## Run it locally

Requires Node.js (for the TypeScript compiler) and Python 3 (for the static server), or any
static file server you prefer.

```bash
npm install        # installs TypeScript (dev dependency only)
npm run build      # compiles src/ to dist/
npm run serve      # serves the folder at http://localhost:8000
```

Or in one step: `npm run dev` (build + serve). While editing, `npm run watch` recompiles on
every change; refresh the browser to see it. `npm run typecheck` verifies types without
emitting files.

Note: because the compiled code uses native ES modules, opening `index.html` directly from
disk (`file://`) will not load the JavaScript in most browsers. Serve the folder over HTTP
instead, as above.

## Why `dist/` is committed

GitHub Pages serves this repository straight from the branch, with no build step. If the
compiled JavaScript were git-ignored, the published page would load without its scripts. So
`dist/` is versioned on purpose: after changing anything in `src/`, run `npm run build` and
commit the updated `dist/` together with the source change. The alternative, a CI workflow
that builds and deploys on push, is a reasonable next step if the project grows; it is not
required today.

## Production notes

Two paths to make the audit fully real:

1. **Without AI:** a small backend running PageSpeed Insights / Lighthouse plus Playwright
   for console errors, broken links and unresponsive flows. Cost per audit: near zero.
2. **With AI:** a model interprets the collected evidence and writes the report in business
   language, prioritizing defects by impact. Cost per audit: cents.

## Author

**Aldair Corona** — QA Analyst | Functional Testing, AI-assisted testing. Concept, design
and build of this case study under my personal brand, Corgut.
