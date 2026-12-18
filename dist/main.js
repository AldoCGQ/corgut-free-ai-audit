/**
 * Entry point: ticker loop, footer year and module initialization.
 */
import { initAuditForm } from "./audit-form.js";
import { initContactModal } from "./contact.js";
import { getElement } from "./dom.js";
import { initQuickNav } from "./nav.js";
/* Ticker: duplicate track for a seamless loop */
const track = getElement("ticker-track");
track.innerHTML += track.innerHTML;
getElement("year").textContent = String(new Date().getFullYear());
initQuickNav();
initContactModal();
initAuditForm();
//# sourceMappingURL=main.js.map