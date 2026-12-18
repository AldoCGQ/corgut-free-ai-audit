/**
 * Downloadable audit report, generated entirely in the browser.
 * Uses the jsPDF UMD build loaded from CDN in index.html; if that library
 * did not load, falls back to a plain text report with the same content.
 */
import { scoreOf } from "./audit.js";
const STATUS_COLORS = {
    pass: [76, 106, 0],
    warn: [154, 107, 0],
    fail: [214, 58, 58],
    info: [106, 84, 232],
};
export function downloadReport(report) {
    const score = scoreOf(report.checks);
    const fileName = "corgut-audit-" + report.hostname.replace(/[^a-z0-9.-]/gi, "") + ".pdf";
    if (!window.jspdf?.jsPDF) {
        downloadTextReport(report, score, fileName);
        return;
    }
    const doc = new window.jspdf.jsPDF({ unit: "mm", format: "a4" });
    const W = 210;
    const margin = 18;
    let y = 0;
    /* Header band */
    doc.setFillColor(16, 19, 24);
    doc.rect(0, 0, W, 34, "F");
    doc.setTextColor(200, 245, 66);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("corgut.", margin, 16);
    doc.setTextColor(238, 241, 234);
    doc.setFontSize(11);
    doc.text("Free AI Audit report", margin, 25);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(154, 165, 177);
    doc.text(report.date.toLocaleString(), W - margin, 25, { align: "right" });
    y = 48;
    doc.setTextColor(20, 24, 29);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text(report.hostname, margin, y);
    y += 7;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(82, 94, 105);
    doc.text(report.url, margin, y);
    y += 12;
    /* Score */
    doc.setFillColor(185, 230, 46);
    doc.roundedRect(margin, y, 52, 22, 3, 3, "F");
    doc.setTextColor(20, 27, 4);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text(score + " / 100", margin + 6, y + 14.5);
    doc.setFontSize(10.5);
    doc.setTextColor(20, 24, 29);
    const verdict = score >= 80
        ? "Solid basics. The interesting bugs hide in flows."
        : score >= 55
            ? "Needs attention. Fix the flagged items first."
            : "Red flags found. Start with the flagged items.";
    doc.text(doc.splitTextToSize(verdict, 105), margin + 60, y + 9);
    y += 34;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("Live checks from your browser", margin, y);
    y += 4;
    doc.setDrawColor(200, 245, 66);
    doc.setLineWidth(1.1);
    doc.line(margin, y, margin + 30, y);
    y += 9;
    report.checks.forEach((c) => {
        const detailLines = doc.splitTextToSize(c.detail, W - margin * 2 - 24);
        const needed = 8 + detailLines.length * 4.6;
        if (y + needed > 278) {
            doc.addPage();
            y = 20;
        }
        doc.setFont("helvetica", "bold");
        doc.setFontSize(9);
        const col = STATUS_COLORS[c.status] ?? STATUS_COLORS.info;
        doc.setTextColor(col[0], col[1], col[2]);
        doc.text(c.status.toUpperCase(), margin, y);
        doc.setTextColor(20, 24, 29);
        doc.setFontSize(11);
        doc.text(c.name, margin + 24, y);
        y += 5.5;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9.5);
        doc.setTextColor(82, 94, 105);
        doc.text(detailLines, margin + 24, y);
        y += detailLines.length * 4.6 + 6;
    });
    if (y > 252) {
        doc.addPage();
        y = 20;
    }
    y += 4;
    doc.setFillColor(16, 19, 24);
    doc.roundedRect(margin, y, W - margin * 2, 30, 3, 3, "F");
    doc.setTextColor(200, 245, 66);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12.5);
    doc.text("Next step: the 48 hour pilot", margin + 7, y + 11);
    doc.setTextColor(238, 241, 234);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.text(doc.splitTextToSize("A human tester explores your critical flows for two days and delivers a prioritized defect report with evidence and a go or no-go call.", W - margin * 2 - 14), margin + 7, y + 18);
    doc.setFontSize(8);
    doc.setTextColor(130, 140, 150);
    doc.text("Generated in your browser by Corgut. Live checks only; sample findings from the landing page are not included.", margin, 290);
    doc.save(fileName);
}
/** Fallback: plain text report if the PDF library did not load. */
function downloadTextReport(report, score, fileName) {
    const lines = [
        "CORGUT FREE AI AUDIT",
        report.url,
        report.date.toLocaleString(),
        "Live score: " + score + " / 100",
        "",
    ];
    report.checks.forEach((c) => {
        lines.push("[" + c.status.toUpperCase() + "] " + c.name, c.detail, "");
    });
    lines.push("Next step: the Corgut 48 hour pilot tests real flows with a human tester.");
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = fileName.replace(/\.pdf$/, ".txt");
    a.click();
    URL.revokeObjectURL(a.href);
}
//# sourceMappingURL=report.js.map