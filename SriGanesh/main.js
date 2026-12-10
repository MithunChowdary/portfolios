(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("icon-sun");
  const moonIcon = document.getElementById("icon-moon");

  const applyTheme = (mode) => {
    if (mode === "light") {
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
    }
    localStorage.setItem("sriganesh-theme", mode);
    if (sunIcon && moonIcon) {
      sunIcon.style.display = mode === "dark" ? "block" : "none";
      moonIcon.style.display = mode === "dark" ? "none" : "block";
    }
  };

  const savedTheme = localStorage.getItem("sriganesh-theme");
  applyTheme(savedTheme === "light" ? "light" : "dark");

  themeBtn?.addEventListener("click", () => {
    const isLight = root.classList.contains("light");
    applyTheme(isLight ? "dark" : "light");
  });

  // Rotating role ticker (matching animeshh.me hero)
  const roles = [
    "Python Automation Developer",
    "Full Stack Flask Engineer",
    "REST API & MySQL Builder",
    "LLM & Prompt Developer",
  ];
  const tickerEl = document.getElementById("role-ticker");
  let roleIdx = 0;
  if (tickerEl) {
    setInterval(() => {
      tickerEl.style.opacity = "0";
      tickerEl.style.transform = "translateY(-6px)";
      setTimeout(() => {
        roleIdx = (roleIdx + 1) % roles.length;
        tickerEl.textContent = roles[roleIdx];
        tickerEl.style.opacity = "1";
        tickerEl.style.transform = "translateY(0)";
      }, 220);
    }, 3200);
  }

  // Live IST clock in footer
  const clockEl = document.getElementById("ist-clock");
  const updateClock = () => {
    if (!clockEl) return;
    clockEl.textContent = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(new Date());
  };
  updateClock();
  setInterval(updateClock, 1000);

  // Floating Index active section observer
  const indexLinks = document.querySelectorAll("[data-index-link]");
  const sections = Array.from(indexLinks)
    .map((a) => document.getElementById(a.dataset.indexLink))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          indexLinks.forEach((l) => {
            l.classList.toggle("is-active", l.dataset.indexLink === entry.target.id);
          });
        }
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
  }

  // Copy email / phone
  const copyStatus = document.getElementById("copy-status");
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const val = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(val);
      if (copyStatus) {
        copyStatus.textContent = `copied ${val} to clipboard`;
        clearTimeout(copyStatus._t);
        copyStatus._t = setTimeout(() => {
          copyStatus.textContent = "";
        }, 1800);
      }
    } catch {
      if (btn.dataset.fallback) {
        window.location.href = btn.dataset.fallback;
      }
    }
  });

  // Command palette (⌘K / Ctrl+K)
  const cmdDialog = document.getElementById("cmd-dialog");
  const openPalette = () => cmdDialog && !cmdDialog.open && cmdDialog.showModal();
  document.getElementById("cmd-open")?.addEventListener("click", openPalette);
  document.getElementById("cmd-close")?.addEventListener("click", () => cmdDialog?.close());

  cmdDialog?.addEventListener("click", (e) => {
    if (e.target === cmdDialog || e.target.closest("[data-cmd-close]")) {
      cmdDialog.close();
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdDialog?.open) cmdDialog.close();
      else openPalette();
    }
  });
})();
