(() => {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("icon-sun");
  const moonIcon = document.getElementById("icon-moon");

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("suryakiran-theme", theme);
    if (sunIcon && moonIcon) {
      sunIcon.style.display = theme === "dark" ? "block" : "none";
      moonIcon.style.display = theme === "dark" ? "none" : "block";
    }
  };

  const saved = localStorage.getItem("suryakiran-theme");
  applyTheme(saved === "light" ? "light" : "dark");

  toggleBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // Scroll progress bar
  const progressBar = document.getElementById("scroll-progress");
  const updateProgress = () => {
    if (!progressBar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    progressBar.style.width = `${pct}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Copy email / phone
  const feedback = document.getElementById("copy-feedback");
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const val = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(val);
      if (feedback) {
        feedback.textContent = `Copied ${val}`;
        clearTimeout(feedback._t);
        feedback._t = setTimeout(() => {
          feedback.textContent = "";
        }, 1600);
      }
    } catch {
      if (btn.dataset.fallback) {
        window.location.href = btn.dataset.fallback;
      }
    }
  });

  // Back to top
  document.getElementById("back-top")?.addEventListener("click", (e) => {
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
})();
