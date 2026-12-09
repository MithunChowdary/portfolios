(() => {
  // 1. Live IST Clock in footer (matching heyamit.dev)
  const clockEl = document.getElementById("ist-clock");
  const updateClock = () => {
    if (!clockEl) return;
    clockEl.textContent =
      new Date()
        .toLocaleString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "Asia/Kolkata",
        })
        .toLowerCase() + " IST";
  };
  updateClock();
  setInterval(updateClock, 30000);

  // 2. Back to top
  document.getElementById("back-to-top")?.addEventListener("click", () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });

  // 3. Borderless stippled particle portrait (matching heyamit.dev AsciiPortrait physics)
  const canvas = document.getElementById("ascii-canvas");
  const rawPoints = window.ASCII_POINTS;
  if (canvas && Array.isArray(rawPoints) && rawPoints.length) {
    const ctx = canvas.getContext("2d", { alpha: true });
    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const palette = ["#8a8178", "#d4be98", "#ebdbb2", "#b8c572"];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999 };

    const particles = rawPoints.map(([bx, by, colIdx, ch]) => {
      const angle = Math.atan2(by - cy, bx - cx) + Math.random() * 2;
      const dist = Math.hypot(bx - cx, by - cy) + (Math.random() * 260 + 110);
      const sx = cx + Math.cos(angle) * dist;
      const sy = cy + Math.sin(angle) * dist;
      return {
        char: ch,
        x: reduceMotion ? bx : sx,
        y: reduceMotion ? by : sy,
        spawnX: sx,
        spawnY: sy,
        baseX: bx,
        baseY: by,
        vx: 0,
        vy: 0,
        density: Math.random() * 14 + 5,
        color: palette[colIdx] || "#d4be98",
      };
    });

    const drawFrame = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.font = "8px JetBrains Mono, monospace";
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";

      const radius = window.innerWidth > 768 ? 65 : 70;
      const rSq = radius * radius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduceMotion) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < rSq && distSq > 0) {
            const d = Math.sqrt(distSq);
            const nx = dx / d;
            const ny = dy / d;
            const force = (radius - d) / radius;
            const sx = ny;
            const sy = -nx;
            const pushX = (nx + sx * 1.5) * force * p.density;
            const pushY = (ny + sy * 1.5) * force * p.density;
            p.x -= pushX;
            p.y -= pushY;
            p.vx = -pushX * 0.4;
            p.vy = -pushY * 0.4;
          } else {
            const ex = p.x - p.baseX;
            const ey = p.y - p.baseY;
            if (ex * ex + ey * ey > 16) {
              const step = Math.max(3.5, p.density * 0.65);
              p.x -= ex / step;
              p.y -= ey / step;
              p.vx = 0;
              p.vy = 0;
            } else {
              const jitter = 2.0;
              const tx = p.baseX + (Math.random() - 0.5) * jitter;
              const ty = p.baseY + (Math.random() - 0.5) * jitter;
              p.vx = (p.vx + (tx - p.x) * 0.16) * 0.78;
              p.vy = (p.vy + (ty - p.y) * 0.16) * 0.78;
              if (Math.random() < 0.02) {
                p.vx += (Math.random() - 0.5) * 1.5;
                p.vy += (Math.random() - 0.5) * 1.5;
              }
              p.x += p.vx;
              p.y += p.vy;
            }
          }
        }

        const displaced = (p.x - p.baseX) ** 2 + (p.y - p.baseY) ** 2 > 16;
        ctx.fillStyle = displaced ? "#ffffff" : p.color;
        ctx.fillText(p.char, p.x, p.y);
      }

      if (!reduceMotion) {
        requestAnimationFrame(drawFrame);
      }
    };

    const setPointer = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * W;
      pointer.y = ((clientY - rect.top) / rect.height) * H;
    };

    canvas.addEventListener("mousemove", (e) => setPointer(e.clientX, e.clientY));
    canvas.addEventListener("mouseleave", () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });
    canvas.addEventListener("touchmove", (e) => {
      if (e.touches[0]) setPointer(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    canvas.addEventListener("touchend", () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });
    canvas.addEventListener("click", () => {
      if (reduceMotion) return;
      pointer.x = -9999;
      pointer.y = -9999;
      for (const p of particles) {
        p.x = p.spawnX;
        p.y = p.spawnY;
        p.vx = 0;
        p.vy = 0;
      }
    });

    drawFrame();
  }

  // 4. Hire form -> opens pre-filled mailto draft cleanly
  const form = document.getElementById("hire-form");
  const emailInput = document.getElementById("contact-email");
  const subjectInput = document.getElementById("contact-subject");
  const msgInput = document.getElementById("contact-message");
  const sendBtn = document.getElementById("send-btn");
  const statusEl = document.getElementById("contact-status");

  const updateSendState = () => {
    if (!sendBtn || !emailInput || !msgInput) return;
    sendBtn.disabled = !(emailInput.value.trim() && msgInput.value.trim());
  };

  emailInput?.addEventListener("input", updateSendState);
  msgInput?.addEventListener("input", updateSendState);

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const from = emailInput.value.trim();
    const subject = encodeURIComponent(
      subjectInput.value.trim() || "Opportunity for Siva Tejananda"
    );
    const body = encodeURIComponent(
      `From: ${from}\n\n${msgInput.value.trim()}`
    );
    if (statusEl) {
      statusEl.textContent = "opening mail client...";
      statusEl.className = "text-xs text-terminal";
    }
    window.location.href = `mailto:sivatejanandareddy@gmail.com?subject=${subject}&body=${body}`;
  });

  // Focus hire form when email link in hero is clicked
  document.getElementById("hero-email-btn")?.addEventListener("click", (e) => {
    e.preventDefault();
    form?.scrollIntoView({ behavior: "smooth", block: "center" });
    emailInput?.focus({ preventScroll: true });
    form?.classList.add("is-highlighted");
    setTimeout(() => form?.classList.remove("is-highlighted"), 1600);
  });

  // 5. Copy email / phone buttons
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const val = btn.dataset.copy;
    const orig = btn.textContent;
    try {
      await navigator.clipboard.writeText(val);
      btn.textContent = "copied!";
      setTimeout(() => {
        btn.textContent = orig;
      }, 1400);
    } catch {
      if (btn.dataset.fallback) window.location.href = btn.dataset.fallback;
    }
  });
})();
