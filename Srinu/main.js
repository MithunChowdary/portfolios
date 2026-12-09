(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const iconSun = document.getElementById("icon-sun");
  const iconMoon = document.getElementById("icon-moon");

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("srinu-theme", theme);
    if (iconSun && iconMoon) {
      iconSun.style.display = theme === "dark" ? "block" : "none";
      iconMoon.style.display = theme === "dark" ? "none" : "block";
    }
  };

  const savedTheme = localStorage.getItem("srinu-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  } else {
    applyTheme("light");
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  // Click-to-copy for email & phone
  const toast = document.getElementById("copy-toast");
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      if (toast) {
        toast.textContent = "copied!";
        toast.classList.add("is-shown");
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => {
          toast.classList.remove("is-shown");
        }, 1600);
      }
    } catch {
      if (btn.dataset.fallback) {
        window.location.href = btn.dataset.fallback;
      }
    }
  });
})();
