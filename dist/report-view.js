/**
 * Renders an audit report into the results panel: score ring, verdict
 * and the list of live checks.
 */
import { scoreOf } from "./audit.js";
import { getElement } from "./dom.js";
export function renderReport(report) {
    const score = scoreOf(report.checks);
    getElement("result-domain").textContent = report.hostname;
    getElement("result-when").textContent =
        "Checked " +
            report.date.toLocaleString() +
            " from your browser. Live checks only; sample findings are labeled separately.";
    getElement("score-value").textContent = String(score);
    getElement("score-ring").setAttribute("aria-label", "Audit score " + score + " out of 100");
    const arc = getElement("score-arc");
    arc.style.strokeDashoffset = String(452.4 * (1 - score / 100));
    arc.style.stroke =
        score >= 80 ? "var(--lime)" : score >= 55 ? "var(--warn)" : "var(--fail)";
    getElement("score-verdict").textContent =
        score >= 80
            ? "Solid basics"
            : score >= 55
                ? "Needs attention"
                : "Red flags found";
    getElement("score-note").textContent =
        score >= 80
            ? "The measurable basics look healthy. The interesting bugs usually hide in flows, which is pilot territory."
            : score >= 55
                ? "Some basics need work. Fix the flagged items, then test the flows behind them."
                : "Several basics are failing. Start with the flagged items before spending on growth.";
    const list = getElement("checks-list");
    list.innerHTML = "";
    report.checks.forEach((c) => {
        const row = document.createElement("div");
        row.className = "check";
        const pill = document.createElement("span");
        pill.className = "pill " + c.status;
        pill.textContent = c.status === "info" ? "Info" : c.status;
        const body = document.createElement("div");
        const b = document.createElement("b");
        b.textContent = c.name;
        const p = document.createElement("p");
        p.textContent = c.detail;
        body.appendChild(b);
        body.appendChild(p);
        row.appendChild(pill);
        row.appendChild(body);
        list.appendChild(row);
    });
    const results = getElement("results");
    results.classList.add("show");
    results.scrollIntoView({ behavior: "smooth", block: "start" });
}
//# sourceMappingURL=report-view.js.map