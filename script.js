/* =========================================================
   CodeRetro — minimal JS
   - Sets footer year
   - Optional "Glow Mode" toggle (still dark; boosts neon variables)
   ========================================================= */

(() => {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const toggle = document.getElementById("modeToggle");
    const root = document.documentElement;

    // Load preference (if any)
    const saved = localStorage.getItem("coderetro_glow");
    if (saved === "1") {
        root.classList.add("glow");
        toggle?.setAttribute("aria-pressed", "true");
    }

    toggle?.addEventListener("click", () => {
        const on = root.classList.toggle("glow");
        toggle.setAttribute("aria-pressed", on ? "true" : "false");
        localStorage.setItem("coderetro_glow", on ? "1" : "0");
    });

    // Tiny hover spark: add a class on pointer enter (purely cosmetic)
    // (kept minimal; CSS already handles hover glow)
    const cards = document.querySelectorAll(".project-card, .feature-card");
    cards.forEach((card) => {
        card.addEventListener("pointerenter", () => card.classList.add("hot"));
        card.addEventListener("pointerleave", () => card.classList.remove("hot"));
    });
})();
