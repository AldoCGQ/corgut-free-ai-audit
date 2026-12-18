/**
 * Shared types for the Corgut Free AI Audit landing page.
 */

export type CheckStatus = "pass" | "warn" | "fail" | "info";

export interface AuditCheck {
  status: CheckStatus;
  name: string;
  detail: string;
}

export interface AuditReport {
  url: string;
  hostname: string;
  checks: AuditCheck[];
  date: Date;
}

/**
 * Progress reporter used by the audit engine so the checks stay decoupled
 * from the DOM: the UI decides how each step is displayed.
 */
export interface AuditStep {
  finish(ok: boolean, label?: string): void;
}

export interface AuditStepLogger {
  log(label: string): AuditStep;
}

/* ------------------------------------------------------------------ */
/* Minimal typing for the jsPDF UMD build loaded from CDN in index.html */
/* ------------------------------------------------------------------ */

export interface JsPdfDocument {
  setFillColor(r: number, g: number, b: number): void;
  rect(x: number, y: number, w: number, h: number, style: string): void;
  roundedRect(
    x: number,
    y: number,
    w: number,
    h: number,
    rx: number,
    ry: number,
    style: string,
  ): void;
  setTextColor(r: number, g: number, b: number): void;
  setFont(fontName: string, fontStyle: string): void;
  setFontSize(size: number): void;
  text(
    text: string | string[],
    x: number,
    y: number,
    options?: { align: string },
  ): void;
  splitTextToSize(text: string, maxWidth: number): string[];
  setDrawColor(r: number, g: number, b: number): void;
  setLineWidth(width: number): void;
  line(x1: number, y1: number, x2: number, y2: number): void;
  addPage(): void;
  save(filename: string): void;
}

export interface JsPdfConstructor {
  new (options: { unit: string; format: string }): JsPdfDocument;
}

declare global {
  interface Window {
    jspdf?: { jsPDF: JsPdfConstructor };
  }
}
