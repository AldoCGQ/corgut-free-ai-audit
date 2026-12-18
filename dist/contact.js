/**
 * Contact modal shared by every call to action on the page
 * (header, pilot, final band). Demo flow: validates and confirms on
 * screen, stores nothing.
 */
import { getElement } from "./dom.js";
import { EMAIL_PATTERN } from "./validation.js";
export function initContactModal() {
    const overlay = getElement("modal-overlay");
    const modalTitle = getElement("modal-title");
    const topicSelect = getElement("contact-topic");
    const modalMsg = getElement("modal-msg");
    const nameInput = getElement("contact-name");
    const emailInput = getElement("contact-email");
    const form = getElement("contact-form");
    let lastFocus = null;
    function openModal(topic) {
        lastFocus = document.activeElement;
        if (topic) {
            modalTitle.textContent = topic;
            for (let i = 0; i < topicSelect.options.length; i++) {
                if (topicSelect.options[i]?.text === topic) {
                    topicSelect.selectedIndex = i;
                }
            }
        }
        modalMsg.className = "modal-msg";
        modalMsg.textContent = "";
        overlay.classList.add("open");
        document.body.style.overflow = "hidden";
        nameInput.focus();
    }
    function closeModal() {
        overlay.classList.remove("open");
        document.body.style.overflow = "";
        if (lastFocus instanceof HTMLElement)
            lastFocus.focus();
    }
    document.querySelectorAll("[data-contact]").forEach((btn) => {
        btn.addEventListener("click", () => {
            openModal(btn.getAttribute("data-contact"));
        });
    });
    getElement("modal-close").addEventListener("click", closeModal);
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay)
            closeModal();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && overlay.classList.contains("open")) {
            closeModal();
        }
    });
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        if (!name || !EMAIL_PATTERN.test(email)) {
            modalMsg.className = "modal-msg err";
            modalMsg.textContent =
                "Please add your name and a valid email so we can reply.";
            return;
        }
        modalMsg.className = "modal-msg ok";
        modalMsg.textContent =
            "Thanks, " +
                name.split(" ")[0] +
                ". Your " +
                topicSelect.value.toLowerCase() +
                " request is in. In production this would land in the Corgut inbox; in this demo nothing was stored.";
        form.reset();
    });
}
//# sourceMappingURL=contact.js.map