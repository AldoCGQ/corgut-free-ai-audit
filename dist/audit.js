/**
 * Free AI Audit engine.
 *
 * Every check here is a real measurement taken from the visitor's browser:
 * HTTPS, reachability and response time, favicon, and page-source reading
 * (title, meta description, viewport, language, image alt text, form
 * labels, heading structure) when the target site allows cross-origin
 * reads. Anything the browser cannot measure is reported as an explicit
 * "info" check, never as a fake result. The labeled sample analysis on
 * the landing page is static HTML and does not come from this module.
 */
function withTimeout(promise, ms) {
    return Promise.race([
        promise,
        new Promise((_resolve, reject) => {
            setTimeout(() => reject(new Error("timeout")), ms);
        }),
    ]);
}
function checkFavicon(origin) {
    return withTimeout(new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = origin + "/favicon.ico?corgut=" + Date.now();
    }), 4000).catch(() => false);
}
export async function runAudit(raw, logger) {
    let value = raw.trim();
    if (!value) {
        throw new Error("Paste your product URL first, for example https://your-product.com");
    }
    if (!/^https?:\/\//i.test(value))
        value = "https://" + value;
    let url;
    try {
        url = new URL(value);
    }
    catch {
        throw new Error("That does not look like a valid URL. Try something like https://your-product.com");
    }
    if (!url.hostname.includes(".")) {
        throw new Error("That domain looks incomplete. Check it and try again.");
    }
    const checks = [];
    /* 1. HTTPS */
    let step = logger.log("checking https");
    const isHttps = url.protocol === "https:";
    checks.push({
        status: isHttps ? "pass" : "fail",
        name: "Secure connection (HTTPS)",
        detail: isHttps
            ? "The site is served over HTTPS, so traffic between users and your product is encrypted."
            : "The site is not using HTTPS. Browsers warn users away and search engines rank it lower.",
    });
    step.finish(isHttps, "https " + (isHttps ? "enabled" : "missing"));
    /* 2. Reachability and response time (opaque request) */
    step = logger.log("pinging " + url.hostname);
    const started = performance.now();
    let reachable = true;
    try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 9000);
        await fetch(url.href, {
            mode: "no-cors",
            cache: "no-store",
            signal: ctrl.signal,
        });
        clearTimeout(timer);
    }
    catch {
        reachable = false;
    }
    const elapsed = Math.round(performance.now() - started);
    if (!reachable) {
        checks.push({
            status: "fail",
            name: "Site responds",
            detail: "Your browser could not reach the site. It may be down, blocking requests, or the URL may be wrong.",
        });
        step.finish(false, "no response from " + url.hostname);
    }
    else {
        const speedStatus = elapsed < 1500 ? "pass" : elapsed < 3500 ? "warn" : "fail";
        checks.push({
            status: speedStatus,
            name: "Response time",
            detail: "First response arrived in about " +
                elapsed +
                " ms from your browser. " +
                (speedStatus === "pass"
                    ? "That feels snappy."
                    : speedStatus === "warn"
                        ? "Acceptable, but there is room to speed up."
                        : "Slow first responses cost conversions; this deserves a look."),
        });
        step.finish(speedStatus !== "fail", "responded in ~" + elapsed + " ms");
    }
    /* 3. Favicon */
    step = logger.log("looking for favicon");
    const hasFavicon = await checkFavicon(url.origin);
    checks.push({
        status: hasFavicon ? "pass" : "warn",
        name: "Favicon present",
        detail: hasFavicon
            ? "A favicon was found, so tabs and bookmarks show your brand instead of a blank page icon."
            : "No favicon found at /favicon.ico. Small detail, but it is the icon users see in every tab.",
    });
    step.finish(hasFavicon, hasFavicon ? "favicon found" : "favicon missing");
    /* 4. Page source, only when CORS allows reading it */
    step = logger.log("reading page source");
    let html = null;
    try {
        const res = await withTimeout(fetch(url.href, { cache: "no-store" }), 9000);
        if (res.ok)
            html = await res.text();
    }
    catch {
        html = null;
    }
    if (html) {
        step.finish(true, "page source readable");
        const doc = new DOMParser().parseFromString(html, "text/html");
        const title = (doc.querySelector("title")?.textContent ?? "").trim();
        checks.push({
            status: title.length >= 10 ? "pass" : title ? "warn" : "fail",
            name: "Page title",
            detail: title
                ? 'Title found: "' +
                    title.slice(0, 80) +
                    '"' +
                    (title.length < 10
                        ? ". It is very short for search results and tabs."
                        : ".")
                : "No title tag found. Tabs, bookmarks and search results have nothing to show.",
        });
        const desc = doc.querySelector('meta[name="description"]');
        const descText = desc ? (desc.getAttribute("content") ?? "").trim() : "";
        checks.push({
            status: descText.length >= 50 ? "pass" : descText ? "warn" : "fail",
            name: "Meta description",
            detail: descText
                ? "A meta description is present (" +
                    descText.length +
                    " characters), which helps search snippets sell the click."
                : "No meta description. Search engines will improvise your snippet, rarely in your favor.",
        });
        const viewport = doc.querySelector('meta[name="viewport"]');
        checks.push({
            status: viewport ? "pass" : "fail",
            name: "Mobile viewport",
            detail: viewport
                ? "Viewport meta tag found, so the layout can adapt to phone screens."
                : "No viewport meta tag. On phones the page will render zoomed out like a desktop site.",
        });
        const lang = doc.documentElement.getAttribute("lang");
        checks.push({
            status: lang ? "pass" : "warn",
            name: "Language declared",
            detail: lang
                ? 'The page declares lang="' +
                    lang +
                    '", which helps screen readers pronounce content correctly.'
                : "No lang attribute on the html element. Screen readers may use the wrong pronunciation rules.",
        });
        const imgs = Array.from(doc.querySelectorAll("img"));
        if (imgs.length) {
            const withAlt = imgs.filter((i) => i.hasAttribute("alt")).length;
            const ratio = withAlt / imgs.length;
            checks.push({
                status: ratio === 1 ? "pass" : ratio >= 0.7 ? "warn" : "fail",
                name: "Image alt text",
                detail: withAlt +
                    " of " +
                    imgs.length +
                    " images carry alt text. " +
                    (ratio === 1
                        ? "Screen reader users get the full picture."
                        : "Missing alt text hides content from screen readers and search engines."),
            });
        }
        const fields = Array.from(doc.querySelectorAll("input:not([type=hidden]):not([type=submit]):not([type=button]), select, textarea"));
        if (fields.length) {
            const labeled = fields.filter((f) => f.getAttribute("aria-label") ||
                f.getAttribute("aria-labelledby") ||
                (f.id && doc.querySelector('label[for="' + f.id + '"]')) ||
                f.closest("label")).length;
            const fratio = labeled / fields.length;
            checks.push({
                status: fratio === 1 ? "pass" : fratio >= 0.6 ? "warn" : "fail",
                name: "Form labels",
                detail: labeled +
                    " of " +
                    fields.length +
                    " form fields have an accessible label. " +
                    (fratio === 1
                        ? "Forms are usable with assistive tech."
                        : "Unlabeled fields are a conversion and accessibility problem, especially on signup and checkout."),
            });
        }
        const h1s = doc.querySelectorAll("h1").length;
        checks.push({
            status: h1s === 1 ? "pass" : "warn",
            name: "Heading structure",
            detail: h1s === 1
                ? "Exactly one H1 heading, which keeps the page outline clear for users and search engines."
                : h1s === 0
                    ? "No H1 heading found. The page has no clear main headline for assistive tech or search."
                    : h1s +
                        " H1 headings found. One clear main headline usually works better.",
        });
    }
    else {
        step.finish(false, "source blocked by CORS");
        checks.push({
            status: "info",
            name: "Page source not readable from the browser",
            detail: "The site does not allow other pages to read its HTML (CORS), so title, viewport, alt text and form labels could not be measured here. A server side scan or the 48 hour pilot covers these.",
        });
    }
    return { url: url.href, hostname: url.hostname, checks, date: new Date() };
}
/** Score from 0 to 100; "info" checks are excluded, warnings count half. */
export function scoreOf(checks) {
    const scored = checks.filter((c) => c.status !== "info");
    if (!scored.length)
        return 0;
    const points = scored.reduce((sum, c) => sum + (c.status === "pass" ? 1 : c.status === "warn" ? 0.5 : 0), 0);
    return Math.round((points / scored.length) * 100);
}
//# sourceMappingURL=audit.js.map