/**
 * Wiring for the audit console: the URL form, the live run log, the
 * email capture (demo: confirms, stores nothing) and the PDF button.
 * Holds the most recent report so the email and PDF actions can use it.
 */
import { runAudit } from "./audit.js";
import { getElement } from "./dom.js";
import { downloadReport } from "./report.js";
import { renderReport } from "./report-view.js";
import { EMAIL_PATTERN } from "./validation.js";
function createRunLogger(runLog) {
    return {
        log(label) {
            const li = document.createElement("li");
            li.innerHTML = '<span class="st run">RUN</span><span></span>';
            const text = li.lastChild;
            text.textContent = label;
            runLog.appendChild(li);
            return {
                finish(ok, doneLabel) {
                    const status = li.querySelector(".st");
                    status.className = "st " + (ok ? "ok" : "bad");
                    status.textContent = ok ? "OK" : "FLAG";
                    if (doneLabel)
                        text.textContent = doneLabel;
                },
            };
        },
    };
}
export function initAuditForm() {
    const form = getElement("audit-form");
    const urlInput = getElement("audit-url");
    const auditBtn = getElement("audit-btn");
    const auditError = getElement("audit-error");
    const runLog = getElement("run-log");
    let lastReport = null;
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        auditError.className = "form-error";
        runLog.innerHTML = "";
        runLog.classList.add("show");
        auditBtn.disabled = true;
        auditBtn.textContent = "Auditing...";
        try {
            lastReport = await runAudit(urlInput.value, createRunLogger(runLog));
            renderReport(lastReport);
        }
        catch (err) {
            auditError.textContent =
                err instanceof Error ? err.message : String(err);
            auditError.className = "form-error show";
            runLog.classList.remove("show");
        }
        finally {
            auditBtn.disabled = false;
            auditBtn.textContent = "Audit it";
        }
    });
    /* Email capture (demo: confirms, stores nothing) */
    const emailForm = getElement("email-form");
    const emailInput = getElement("email-input");
    const emailMsg = getElement("email-msg");
    emailForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        if (!EMAIL_PATTERN.test(email)) {
            emailMsg.className = "email-msg err";
            emailMsg.textContent = "That email does not look right. Check it and try again.";
            return;
        }
        emailMsg.className = "email-msg ok";
        emailMsg.textContent =
            "Done. The complete report for " +
                (lastReport ? lastReport.hostname : "your site") +
                " would be sent to " +
                email +
                ". Demo form, so nothing was stored or sent.";
        emailInput.value = "";
    });
    /* PDF report generated in the browser */
    getElement("pdf-btn").addEventListener("click", () => {
        if (!lastReport)
            return;
        downloadReport(lastReport);
    });
}
//# sourceMappingURL=audit-form.js.map