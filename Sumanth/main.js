(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll-reveal for .fade-up, .mark, and .dg
  const revealTargets = document.querySelectorAll(".fade-up, .mark, .dg");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => {
      if (el.classList.contains("mark") || el.classList.contains("dg")) {
        el.classList.add("drawn");
      } else {
        el.classList.add("is-in");
      }
    });
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          const isMarkOrDiagram =
            el.classList.contains("mark") || el.classList.contains("dg");
          const minRatio = el.classList.contains("mark") ? 0.6 : 0;
          if (entry.intersectionRatio < minRatio) continue;
          el.classList.add(isMarkOrDiagram ? "drawn" : "is-in");
          observer.unobserve(el);
        }
      },
      { threshold: [0, 0.2, 0.6], rootMargin: "0px 0px -5% 0px" }
    );
    revealTargets.forEach((el) => observer.observe(el));
  }

  // Resume dialog
  const resumeDialog = document.getElementById("resume-dialog");
  document.addEventListener("click", (e) => {
    if (!resumeDialog) return;
    if (e.target.closest("[data-resume-open]")) {
      resumeDialog.showModal();
      return;
    }
    if (
      resumeDialog.open &&
      (e.target.closest("[data-resume-close]") || e.target === resumeDialog)
    ) {
      resumeDialog.close();
    }
  });

  // Click-to-copy (email, phone)
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const value = btn.dataset.copy;
    const targetId = btn.dataset.feedback || "copied";
    const feedback = document.getElementById(targetId);

    try {
      await navigator.clipboard.writeText(value);
      if (feedback) {
        feedback.textContent = "copied";
        feedback.classList.add("is-visible");
        clearTimeout(feedback._timer);
        feedback._timer = setTimeout(() => {
          feedback.classList.remove("is-visible");
        }, 1600);
      }
    } catch {
      if (btn.dataset.fallbackHref) {
        window.location.href = btn.dataset.fallbackHref;
      }
    }
  });

  // Back to top
  document.addEventListener("click", (e) => {
    const topLink = e.target.closest("a[data-top]");
    if (!topLink) return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  });

  // Interactive chalk diagrams (projects.html)
  document.querySelectorAll("[data-dg-wrap]").forEach((figure) => {
    const svg = figure.querySelector(".dg");
    const noteEl = figure.querySelector("[data-dg-note]");
    const redrawBtn = figure.querySelector("[data-dg-redraw]");
    const defaultNote = noteEl ? noteEl.textContent : "";
    const nodes = figure.querySelectorAll(".dg-node");

    const activateNode = (node) => {
      nodes.forEach((n) => n.classList.remove("is-active"));
      node.classList.add("is-active");
      if (noteEl && node.dataset.note) {
        noteEl.textContent = node.dataset.note;
      }
    };

    nodes.forEach((node) => {
      node.addEventListener("mouseenter", () => activateNode(node));
      node.addEventListener("focus", () => activateNode(node));
      node.addEventListener("click", () => activateNode(node));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activateNode(node);
        }
      });
    });

    if (redrawBtn && svg) {
      redrawBtn.addEventListener("click", () => {
        nodes.forEach((n) => n.classList.remove("is-active"));
        if (noteEl) noteEl.textContent = defaultNote;
        svg.classList.add("dg-reset");
        svg.classList.remove("drawn");
        void svg.getBoundingClientRect();
        svg.classList.remove("dg-reset");
        requestAnimationFrame(() => svg.classList.add("drawn"));
      });
    }
  });
})();
