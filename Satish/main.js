(() => {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("icon-sun");
  const moonIcon = document.getElementById("icon-moon");

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("satish-theme", theme);
    if (sunIcon && moonIcon) {
      sunIcon.style.display = theme === "dark" ? "block" : "none";
      moonIcon.style.display = theme === "dark" ? "none" : "block";
    }
  };

  const saved = localStorage.getItem("satish-theme");
  applyTheme(saved === "dark" ? "dark" : "light");

  toggleBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // Click-to-copy email / phone
  const note = document.getElementById("copy-note");
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      if (note) {
        note.textContent = `Copied ${text}`;
        clearTimeout(note._t);
        note._t = setTimeout(() => {
          note.textContent = "";
        }, 1600);
      }
    } catch {
      if (btn.dataset.fallback) {
        window.location.href = btn.dataset.fallback;
      }
    }
  });

  // Smooth back-to-top
  document.getElementById("back-top")?.addEventListener("click", (e) => {
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
})();
