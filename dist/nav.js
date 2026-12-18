/**
 * Quick navigation in the header: always visible, with the button for the
 * section currently in view highlighted via IntersectionObserver.
 */
export function initQuickNav() {
    const quickLinks = Array.from(document.querySelectorAll("#quick-nav a"));
    if (!("IntersectionObserver" in window))
        return;
    const byId = new Map();
    quickLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (href)
            byId.set(href.slice(1), link);
    });
    const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting)
                return;
            quickLinks.forEach((link) => link.classList.remove("active"));
            byId.get(entry.target.id)?.classList.add("active");
        });
    }, { rootMargin: "-35% 0px -55% 0px" });
    byId.forEach((_link, id) => {
        const section = document.getElementById(id);
        if (section)
            spy.observe(section);
    });
}
//# sourceMappingURL=nav.js.map