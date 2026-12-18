# Corgut Free AI Audit

Landing page for **Corgut** built around one idea: AI can ship a product fast, but somebody still has to test it.

**Your AI wrote the code. We find what it broke.**

## What it does

- **Free AI Audit (main hook):** the visitor pastes a product URL and gets an instant basic incident report. The audit runs 100% in the browser, with no backend and no cost:
  - Real client-side checks: HTTPS, whether the site responds and approximate response time, favicon, and HTML reading when the site allows cross-origin access (title, mobile viewport, image alt text, form labels).
  - Anything the browser cannot measure is shown in a clearly labeled example analysis section. Nothing is presented as a real measurement when it was not measured.
  - The visitor leaves an email to receive the full report (demo flow: validates and confirms on screen, stores nothing).
  - One-click PDF report download, generated in the browser.
- **48-Hour Pilot:** an express paid QA pilot offer with a visual timeline.
- **Call to action:** free consultation and direct contact through a shared contact pop up form.
- **Services and team:** placeholder content (John Doe, Jane Doe, Sam Doe) ready to replace with real profiles.
- **FAQ** and quick navigation in the header with active section highlighting.

## Tech

- Single self-contained `index.html` (HTML, CSS and vanilla JavaScript).
- No build step, no backend, no paid APIs.
- Responsive: works on web and mobile.

## Run it

Open `index.html` in any modern browser, or serve the folder with any static host (GitHub Pages, Vercel, Netlify, Cloudflare Pages).

## Production notes

Two paths to make the audit fully real:

1. **Without AI:** a small backend running PageSpeed Insights / Lighthouse plus Playwright for console errors, broken links and unresponsive flows. Cost per audit: near zero.
2. **With AI:** a model interprets the collected evidence and writes the report in business language, prioritizing defects by impact. Cost per audit: cents.

## Author

Aldair Corona (Corgut), QA Analyst moving into AI-assisted testing.
