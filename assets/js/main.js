/* =========================================================
   MARC-AUREL KIKI — SIGNAL / 2026
   Motion engine · canvas · kinetic type · local AI
   ========================================================= */

(function () {
  "use strict";

  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const staticMode = new URLSearchParams(window.location.search).has("static");

  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (min, max) => min + Math.random() * (max - min);

  document.addEventListener("DOMContentLoaded", () => {
    initLoader();
    initCursor();
    initSpotlight();
    initClickSparks();
    initMenu();
    initHeader();
    initNav();
    initSplitText();
    initReveal();
    initFlowText();
    initCounters();
    initMarquee();
    initHeroCanvas();
    initTilt();
    initScrollFX();
    initChat();
    initContactForm();
    initClock();
  });

  /* ---------------- LOADER ---------------- */
  function initLoader() {
    const loader = document.getElementById("loader");
    const fill = document.getElementById("loader-fill");
    const count = document.getElementById("loader-count");
    const status = document.getElementById("loader-status");

    const showEverything = () => {
      root.classList.add("is-ready");
      document.body.classList.remove("is-lock");
    };

    if (staticMode) {
      root.classList.add("is-static", "is-ready");
      document.body.classList.remove("is-lock");
      if (loader) loader.style.display = "none";
      document.querySelectorAll(".split, [data-reveal], .reveal-img, .skill, .section-head").forEach((el) => {
        el.classList.add("is-in");
      });
      return;
    }

    if (reduce) {
      if (count) count.textContent = "100";
      if (fill) fill.style.width = "100%";
      if (loader) loader.style.display = "none";
      showEverything();
      return;
    }

    if (!loader) {
      showEverything();
      return;
    }

    document.body.classList.add("is-lock");

    const lines = [
      "Initialisation de l'expérience",
      "Chargement des projets",
      "Calibrage du signal",
      "Connexion à l'assistant",
      "Bienvenue."
    ];

    const duration = 2350;
    let finished = false;
    const start = performance.now();

    const done = () => {
      if (finished) return;
      finished = true;
      if (count) count.textContent = "100";
      if (fill) fill.style.width = "100%";
      showEverything();
      window.setTimeout(() => loader.classList.add("is-gone"), 1400);
    };

    const tick = (now) => {
      const p = clamp((now - start) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      if (count) count.textContent = String(Math.floor(eased * 100)).padStart(3, "0");
      if (fill) fill.style.width = (eased * 100) + "%";
      if (status) {
        const i = Math.min(lines.length - 1, Math.floor(p * lines.length));
        status.textContent = lines[i];
      }
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        window.setTimeout(done, 220);
      }
    };

    requestAnimationFrame(tick);
    window.setTimeout(done, duration + 2400);
  }

  /* ---------------- CURSOR + MAGNET ---------------- */
  function initCursor() {
    const ring = document.getElementById("cursor");
    const dot = document.getElementById("cursor-dot");
    const label = document.getElementById("cursor-label");
    const trailWrap = document.getElementById("cursor-trail");
    if (!ring || !dot || !fine || reduce) return;

    document.body.classList.add("has-cursor");

    const trail = [];
    if (trailWrap) {
      for (let i = 0; i < 6; i += 1) {
        const item = document.createElement("i");
        item.style.width = item.style.height = (6 - i * 0.6) + "px";
        item.style.opacity = String(0.5 - i * 0.06);
        trailWrap.appendChild(item);
        trail.push({ el: item, x: innerWidth / 2, y: innerHeight / 2 });
      }
    }

    let mx = innerWidth / 2;
    let my = innerHeight / 2;
    let rx = mx;
    let ry = my;

    const onMove = (event) => {
      mx = event.clientX;
      my = event.clientY;
      dot.style.transform = "translate3d(" + mx + "px, " + my + "px, 0) translate(-50%, -50%)";
    };

    document.addEventListener("pointermove", onMove, { passive: true });

    const render = () => {
      rx = lerp(rx, mx, 0.2);
      ry = lerp(ry, my, 0.2);
      ring.style.transform = "translate3d(" + rx.toFixed(2) + "px, " + ry.toFixed(2) + "px, 0) translate(-50%, -50%)";

      trail.forEach((item, index) => {
        const targetX = index === 0 ? mx : trail[index - 1].x;
        const targetY = index === 0 ? my : trail[index - 1].y;
        item.x = lerp(item.x, targetX, 0.32 - index * 0.025);
        item.y = lerp(item.y, targetY, 0.32 - index * 0.025);
        item.el.style.transform = "translate3d(" + item.x.toFixed(2) + "px, " + item.y.toFixed(2) + "px, 0) translate(-50%, -50%)";
      });

      requestAnimationFrame(render);
    };
    requestAnimationFrame(render);

    const hoverSelector = "a, button, [data-cursor], .skill, .timeline-row, .stat, .project-card, .capability, .portrait-frame";
    const defaultLabels = [
      [".project-card", "Voir"],
      [".skill", "Explorer"],
      [".timeline-row", "Détail"],
      [".stat", "Stats"],
      [".capability", "Capacité"],
      [".portrait-frame", "Portrait"]
    ];

    const labelFor = (target) => {
      const custom = target.getAttribute("data-cursor");
      if (custom) return custom;
      const match = defaultLabels.find(([selector]) => target.matches(selector));
      return match ? match[1] : "";
    };

    document.addEventListener("pointerover", (event) => {
      const target = event.target.closest(hoverSelector);
      if (!target) return;
      ring.classList.add("is-hover");
      if (label) label.textContent = labelFor(target);
    });

    document.addEventListener("pointerout", (event) => {
      const target = event.target.closest(hoverSelector);
      if (!target) return;
      const to = event.relatedTarget;
      if (to && target.contains(to)) return;
      ring.classList.remove("is-hover");
      if (label) label.textContent = "";
    });

    document.addEventListener("pointerdown", () => ring.classList.add("is-down"));
    document.addEventListener("pointerup", () => ring.classList.remove("is-down"));
    document.addEventListener("pointerleave", () => {
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    });
    document.addEventListener("pointerenter", () => {
      ring.style.opacity = "";
      dot.style.opacity = "";
    });

    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (event) => {
        const rect = el.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.16;
        el.style.transform = "translate(" + x.toFixed(1) + "px, " + y.toFixed(1) + "px)";
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  /* ---------------- SPOTLIGHT ---------------- */
  function initSpotlight() {
    const spot = document.getElementById("spotlight");
    if (!spot || !fine || reduce) return;

    let mx = innerWidth / 2;
    let my = innerHeight / 2;
    let x = mx;
    let y = my;

    document.addEventListener("pointermove", (event) => {
      mx = event.clientX;
      my = event.clientY;
    }, { passive: true });

    const loop = () => {
      x = lerp(x, mx, 0.07);
      y = lerp(y, my, 0.07);
      spot.style.transform = "translate3d(" + x.toFixed(1) + "px, " + y.toFixed(1) + "px, 0) translate(-50%, -50%)";
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ---------------- CLICK SPARKS ---------------- */
  function initClickSparks() {
    if (reduce) return;

    document.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      const target = event.target.closest("a, button, .magnetic, .project-card");
      if (!target) return;

      const burst = document.createElement("span");
      burst.className = "click-spark";
      burst.style.left = event.clientX + "px";
      burst.style.top = event.clientY + "px";
      burst.setAttribute("aria-hidden", "true");

      for (let i = 0; i < 10; i += 1) {
        const spark = document.createElement("i");
        const angle = (i / 10) * Math.PI * 2 + rand(-0.3, 0.3);
        const distance = rand(28, 74);
        spark.style.setProperty("--tx", (Math.cos(angle) * distance).toFixed(0) + "px");
        spark.style.setProperty("--ty", (Math.sin(angle) * distance).toFixed(0) + "px");
        spark.style.animationDelay = rand(0, 70).toFixed(0) + "ms";
        spark.style.width = spark.style.height = rand(2, 5).toFixed(0) + "px";
        spark.style.background = i % 4 === 0 ? "var(--vermilion)" : "var(--acid)";
        burst.appendChild(spark);
      }

      const ring = document.createElement("span");
      ring.className = "click-ring";
      ring.style.left = event.clientX + "px";
      ring.style.top = event.clientY + "px";
      ring.setAttribute("aria-hidden", "true");

      document.body.append(burst, ring);
      window.setTimeout(() => { burst.remove(); ring.remove(); }, 900);
    }, { passive: true });
  }

  /* ---------------- MENU ---------------- */
  function initMenu() {
    const toggle = document.getElementById("menu-toggle");
    const menu = document.getElementById("menu");
    const close = document.getElementById("menu-close");
    if (!toggle || !menu) return;

    const setState = (open) => {
      menu.classList.toggle("open", open);
      document.body.classList.toggle("is-lock", open);
      menu.setAttribute("aria-hidden", open ? "false" : "true");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    };

    toggle.addEventListener("click", () => setState(!menu.classList.contains("open")));
    if (close) close.addEventListener("click", () => setState(false));
    menu.querySelectorAll("[data-menu-link], a").forEach((link) => {
      link.addEventListener("click", () => setState(false));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setState(false);
    });
  }

  /* ---------------- HEADER ---------------- */
  function initHeader() {
    const header = document.getElementById("site-header");
    const menu = document.getElementById("menu");
    if (!header) return;
    let lastY = window.scrollY;

    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 30);
      const menuOpen = menu && menu.classList.contains("open");
      if (!menuOpen && y > 520 && y > lastY + 4) {
        header.classList.add("is-hidden");
      } else if (y < lastY - 4 || y < 200) {
        header.classList.remove("is-hidden");
      }
      lastY = y;
    }, { passive: true });
  }

  /* ---------------- SPLIT TEXT ---------------- */
  function initSplitText() {
    if (reduce) return;

    document.querySelectorAll(".split").forEach((el) => {
      if (el.dataset.splitDone) return;
      el.dataset.splitDone = "1";
      const frag = document.createDocumentFragment();
      splitNode(el, frag);
      el.replaceChildren(frag);

      let i = 0;
      el.querySelectorAll(".word-inner").forEach((inner) => {
        inner.style.transitionDelay = Math.min(i * 34, 520) + "ms";
        i += 1;
      });
    });
  }

  function splitNode(node, target) {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            target.appendChild(document.createTextNode(" "));
            return;
          }
          const word = document.createElement("span");
          word.className = "word";
          const inner = document.createElement("span");
          inner.className = "word-inner";
          inner.textContent = part;
          word.appendChild(inner);
          target.appendChild(word);
        });
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        if (child.tagName === "BR") {
          target.appendChild(document.createElement("br"));
          return;
        }
        const clone = child.cloneNode(false);
        splitNode(child, clone);
        target.appendChild(clone);
      }
    });
  }

  /* ---------------- REVEALS ---------------- */
  function initReveal() {
    const targets = Array.from(
      document.querySelectorAll("[data-reveal], .split, .reveal-img, .skill, .section-head")
    );
    if (!targets.length) return;

    if (reduce || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });

    targets.forEach((el) => io.observe(el));
  }

  /* ---------------- FLOW TEXT ---------------- */
  function initFlowText() {
    const blocks = Array.from(document.querySelectorAll("[data-flow-text]"));
    if (!blocks.length || reduce) return;

    blocks.forEach((block) => {
      const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);

      nodes.forEach((node) => {
        const parts = node.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(" "));
            return;
          }
          const span = document.createElement("span");
          span.className = "w";
          span.textContent = part;
          frag.appendChild(span);
        });
        node.parentNode.replaceChild(frag, node);
      });
    });

    const words = blocks.map((block) => Array.from(block.querySelectorAll(".w")));
    let lastCounts = words.map(() => -1);

    const update = () => {
      blocks.forEach((block, b) => {
        const rect = block.getBoundingClientRect();
        const p = clamp((innerHeight * 0.86 - rect.top) / (rect.height + innerHeight * 0.28), 0, 1);
        const lit = Math.round(words[b].length * p);
        if (lit === lastCounts[b]) return;
        lastCounts[b] = lit;
        words[b].forEach((word, i) => word.classList.toggle("is-lit", i < lit));
      });
    };

    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        update();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ---------------- COUNTERS ---------------- */
  function initCounters() {
    const counters = Array.from(document.querySelectorAll("[data-count]"));
    if (!counters.length) return;

    const animate = (el) => {
      if (el.dataset.done) return;
      el.dataset.done = "1";
      const target = Number(el.dataset.count) || 0;
      if (reduce) {
        el.textContent = String(target);
        return;
      }
      const start = performance.now();
      const duration = 1500;
      const step = (now) => {
        const p = clamp((now - start) / duration, 0, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = String(Math.round(eased * target));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach(animate);
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animate(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.55 });
    counters.forEach((el) => io.observe(el));
  }

  /* ---------------- SKILL BARS ---------------- */
  function initBars() {
    const skills = Array.from(document.querySelectorAll(".skill"));
    if (!skills.length) return;

    const fill = (el) => {
      const bar = el.querySelector("[data-fill]");
      if (!bar || bar.dataset.filled) return;
      bar.dataset.filled = "1";
      window.setTimeout(() => {
        bar.style.width = (bar.getAttribute("data-fill") || "0") + "%";
      }, reduce ? 0 : 140);
    };

    if (reduce || !("IntersectionObserver" in window)) {
      skills.forEach(fill);
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        fill(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.3 });
    skills.forEach((el) => io.observe(el));
  }

  /* ---------------- EXPERTISE SHOWCASE ---------------- */
  function initExpertise() {
    const stage = document.getElementById("expertise-stage");
    const capability = document.querySelector(".capability");
    const rows = Array.from(document.querySelectorAll("[data-skill]"));
    const valueEl = document.getElementById("capability-value");
    const nameEl = document.getElementById("capability-name");
    const descEl = document.getElementById("capability-desc");
    const tagsEl = document.getElementById("capability-tags");
    const indexEl = document.getElementById("capability-index");
    const gaugeEl = document.getElementById("capability-gauge");

    if (!stage || !rows.length || !valueEl) return;

    if (capability && fine && !reduce) {
      capability.addEventListener("pointermove", (event) => {
        const bounds = capability.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width) * 100;
        const y = ((event.clientY - bounds.top) / bounds.height) * 100;
        capability.style.setProperty("--pointer-x", clamp(x, 0, 100) + "%");
        capability.style.setProperty("--pointer-y", clamp(y, 0, 100) + "%");
        capability.style.setProperty("--tilt-x", ((50 - y) * 0.035).toFixed(2) + "deg");
        capability.style.setProperty("--tilt-y", ((x - 50) * 0.04).toFixed(2) + "deg");
      }, { passive: true });

      capability.addEventListener("pointerleave", () => {
        capability.style.setProperty("--pointer-x", "82%");
        capability.style.setProperty("--pointer-y", "24%");
        capability.style.setProperty("--tilt-x", "0deg");
        capability.style.setProperty("--tilt-y", "0deg");
      });
    }

    const GAUGE_CIRC = 326.726;
    const setGauge = (score) => {
      if (!gaugeEl) return;
      const offset = ((1 - clamp(score, 0, 100) / 100) * GAUGE_CIRC).toFixed(3);
      gaugeEl.setAttribute("stroke-dashoffset", offset);
    };

    let shown = 0;
    let raf = 0;

    const renderTags = (raw) => {
      if (!tagsEl) return;
      tagsEl.replaceChildren(
        ...String(raw || "")
          .split("|")
          .map((tag) => tag.trim())
          .filter(Boolean)
          .map((tag) => {
            const li = document.createElement("li");
            li.textContent = tag;
            return li;
          })
      );
    };

    const countTo = (target) => {
      if (reduce) {
        shown = target;
        valueEl.textContent = String(target);
        return;
      }
      cancelAnimationFrame(raf);
      const from = shown;
      const start = performance.now();
      const step = (now) => {
        const p = clamp((now - start) / 520, 0, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        shown = from + (target - from) * eased;
        valueEl.textContent = String(Math.round(shown));
        if (p < 1) {
          raf = requestAnimationFrame(step);
        } else {
          shown = target;
          valueEl.textContent = String(target);
        }
      };
      raf = requestAnimationFrame(step);
    };

    const activate = (row, animate) => {
      if (!row) return;
      rows.forEach((item) => {
        item.classList.toggle("is-active", item === row);
      });
      const score = Number(row.dataset.score) || 0;
      if (nameEl) nameEl.textContent = row.dataset.name || "";
      if (descEl) descEl.textContent = row.dataset.desc || "";
      if (indexEl) indexEl.textContent = (row.dataset.index || "01") + " / 06";
      renderTags(row.dataset.tags);
      setGauge(score);
      if (animate) {
        countTo(score);
      } else {
        shown = score;
        valueEl.textContent = String(score);
      }
    };

    rows.forEach((row) => {
      row.addEventListener("mouseenter", () => activate(row, true));
      row.addEventListener("focus", () => activate(row, true));
      row.addEventListener("click", () => activate(row, true));
      row.addEventListener("keydown", (event) => {
        const index = rows.indexOf(row);
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate(row, true);
        } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          const direction = event.key === "ArrowDown" ? 1 : -1;
          rows[(index + direction + rows.length) % rows.length].focus();
        }
      });
    });

    activate(rows[0], false);
  }

  /* ---------------- KINETIC MARQUEE ---------------- */
  function initMarquee() {
    if (reduce) return;
    const tracks = Array.from(document.querySelectorAll(".ticker-track"));
    if (!tracks.length) return;

    let lastY = window.scrollY;
    let lastT = performance.now();
    let velocity = 0;
    let skew = 0;

    window.addEventListener("scroll", () => {
      const now = performance.now();
      const dt = Math.max(1, now - lastT);
      velocity = (window.scrollY - lastY) / dt;
      lastY = window.scrollY;
      lastT = now;
    }, { passive: true });

    const loop = () => {
      const target = clamp(velocity * -22, -11, 11);
      skew = lerp(skew, target, 0.18);
      velocity *= 0.91;
      if (Math.abs(skew) < 0.02) skew = 0;
      tracks.forEach((track) => track.style.setProperty("--skew", skew.toFixed(2) + "deg"));
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ---------------- HERO FLOW CANVAS ---------------- */
  function initHeroCanvas() {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const hero = canvas.parentElement;
    let w = 1;
    let h = 1;
    let dpr = 1;
    let particles = [];
    let raf = 0;
    let t = 0;
    const mouse = { x: -9999, y: -9999 };

    const make = () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      px: 0,
      py: 0,
      speed: rand(0.55, 1.5),
      life: 0,
      max: rand(200, 520),
      width: Math.random() < 0.18 ? 1.2 : 0.65,
      alpha: rand(0.08, 0.3),
      tint: Math.random()
    });

    const reset = (p) => {
      p.x = Math.random() * w;
      p.y = Math.random() * h;
      p.px = p.x;
      p.py = p.y;
      p.life = 0;
      p.max = rand(200, 520);
      p.alpha = rand(0.08, 0.3);
      p.tint = Math.random();
    };

    const resize = () => {
      w = Math.max(1, hero.clientWidth);
      h = Math.max(1, hero.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 1.8);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(55, Math.min(155, Math.round((w * h) / 14500)));
      particles = Array.from({ length: count }, make);
      if (reduce) draw(true);
    };

    const draw = (once) => {
      if (once) {
        ctx.fillStyle = "#0a0a0b";
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.fillStyle = "rgba(10, 10, 11, 0.1)";
        ctx.fillRect(0, 0, w, h);
      }
      t += 0.003;

      ctx.globalCompositeOperation = "lighter";

      particles.forEach((p) => {
        p.px = p.x;
        p.py = p.y;

        const angle =
          Math.sin(p.x * 0.0032 + t * 2.4) +
          Math.cos(p.y * 0.0028 - t * 2.1) +
          Math.sin((p.x + p.y) * 0.0012 + t) * 0.7;

        p.x += Math.cos(angle) * p.speed;
        p.y += Math.sin(angle) * p.speed;

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 180 && dist > 0.1) {
          const force = (180 - dist) / 180;
          p.x += (dx / dist) * force * 1.7;
          p.y += (dy / dist) * force * 1.7;
        }

        let color;
        if (p.tint > 0.93) color = "255, 74, 36, ";
        else if (p.tint > 0.68) color = "168, 216, 255, ";
        else color = "217, 255, 77, ";

        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = color + p.alpha + ")";
        ctx.lineWidth = p.width;
        ctx.stroke();

        p.life += 1;
        if (p.life > p.max || p.x < -30 || p.x > w + 30 || p.y < -30 || p.y > h + 30) {
          reset(p);
        }
      });

      ctx.globalCompositeOperation = "source-over";

      if (!once) raf = requestAnimationFrame(() => draw(false));
    };

    const start = () => {
      if (raf || reduce) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        draw(false);
      });
    };

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    hero.addEventListener("pointermove", (event) => {
      const rect = hero.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    }, { passive: true });

    hero.addEventListener("pointerleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    if ("IntersectionObserver" in window && !reduce) {
      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      });
      io.observe(hero);
    }

    window.addEventListener("resize", () => {
      resize();
      if (!reduce) start();
    }, { passive: true });

    resize();
    if (!reduce) start();
  }

  /* ---------------- 3D TILT ---------------- */
  function initTilt() {
    if (!fine || reduce) return;

    document.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--rx", ((0.5 - y) * 4.5).toFixed(2) + "deg");
        card.style.setProperty("--ry", ((x - 0.5) * 5).toFixed(2) + "deg");
        card.style.setProperty("--pointer-x", (x * 100).toFixed(1) + "%");
        card.style.setProperty("--pointer-y", (y * 100).toFixed(1) + "%");
        card.classList.add("is-tilting");
      }, { passive: true });

      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
        card.classList.remove("is-tilting");
      });
    });

    document.querySelectorAll("[data-tilt]").forEach((frame) => {
      frame.parentElement.addEventListener("pointermove", (event) => {
        const rect = frame.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        frame.style.setProperty("--tilt-x", ((0.5 - y) * 5).toFixed(2) + "deg");
        frame.style.setProperty("--tilt-y", ((x - 0.5) * 6).toFixed(2) + "deg");
      }, { passive: true });

      frame.parentElement.addEventListener("pointerleave", () => {
        frame.style.setProperty("--tilt-x", "0deg");
        frame.style.setProperty("--tilt-y", "0deg");
      });
    });
  }

  /* ---------------- DYNAMIC NAV ---------------- */
  function initNav() {
    const nav = document.querySelector(".nav");
    const navLinks = Array.from(document.querySelectorAll(".nav a[href^='#']"));
    const menuLinks = Array.from(document.querySelectorAll(".menu-nav a[href^='#']"));
    const sections = Array.from(document.querySelectorAll("section[id]"));
    if (!navLinks.length && !menuLinks.length) return;

    const pill = nav ? nav.querySelector(".nav-pill") : null;
    let activeHref = "";
    let hoverLink = null;
    let queued = false;

    const movePill = (link) => {
      if (!pill || !nav) return;
      if (!link) {
        pill.classList.remove("is-ready");
        return;
      }
      const navRect = nav.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      if (!linkRect.width) {
        pill.classList.remove("is-ready");
        return;
      }
      pill.style.width = linkRect.width + "px";
      pill.style.transform =
        "translate3d(" + (linkRect.left - navRect.left).toFixed(1) + "px, -50%, 0)";
      pill.classList.add("is-ready");
    };

    const paint = () => {
      navLinks.forEach((link) => {
        const on = link.getAttribute("href") === activeHref;
        link.classList.toggle("is-active", on);
        if (on) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
      menuLinks.forEach((link) => {
        const on = link.getAttribute("href") === activeHref;
        link.classList.toggle("is-active", on);
        if (on) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
      const activeLink = navLinks.find((link) => link.getAttribute("href") === activeHref);
      movePill(hoverLink || activeLink || null);
    };

    const sync = () => {
      let next = "";
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= innerHeight * 0.4 && rect.bottom > innerHeight * 0.4) {
          next = "#" + section.id;
        }
      });
      activeHref = next;
      paint();
    };

    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        sync();
      });
    };

    if (nav) {
      navLinks.forEach((link) => {
        link.addEventListener("pointerenter", () => {
          if (!fine) return;
          hoverLink = link;
          navLinks.forEach((item) => item.classList.toggle("is-hovered", item === link));
          movePill(link);
        });
      });

      nav.addEventListener("pointerleave", () => {
        hoverLink = null;
        navLinks.forEach((item) => item.classList.remove("is-hovered"));
        paint();
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", onScroll, { once: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(sync).catch(() => {});
    }
    sync();
  }

  /* ---------------- SCROLL ENGINE ---------------- */
  function initScrollFX() {
    const progress = document.getElementById("scroll-progress");
    const cards = Array.from(document.querySelectorAll(".project-card"));
    const portrait = document.querySelector(".hero-portrait");
    const images = Array.from(document.querySelectorAll(".project-media img[data-parallax]"));
    const timeline = document.querySelector(".timeline");
    const timelineFill = document.getElementById("timeline-fill");
    let queued = false;

    const update = () => {
      queued = false;
      const y = window.scrollY;
      const max = root.scrollHeight - innerHeight;

      if (progress) {
        progress.style.height = (max > 0 ? (y / max) * 100 : 0) + "%";
      }

      if (reduce) {
        if (timelineFill) timelineFill.style.height = "100%";
        return;
      }

      if (portrait) {
        const rect = portrait.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - innerHeight / 2) * 0.035;
        portrait.style.transform = "translate3d(0, " + clamp(offset, -26, 26).toFixed(1) + "px, 0)";
      }

      if (innerWidth > 960) {
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) {
            card.style.removeProperty("--recession");
            card.style.removeProperty("--card-opacity");
            return;
          }
          const top = next.getBoundingClientRect().top;
          const p = clamp((innerHeight * 0.96 - top) / (innerHeight * 0.72), 0, 1);
          card.style.setProperty("--recession", (1 - p * 0.045).toFixed(4));
          card.style.setProperty("--card-opacity", (1 - p * 0.38).toFixed(3));
        });
      } else {
        cards.forEach((card) => {
          card.style.removeProperty("--recession");
          card.style.removeProperty("--card-opacity");
        });
      }

      images.forEach((img) => {
        const media = img.parentElement;
        const rect = media.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - innerHeight / 2) * -(parseFloat(img.dataset.parallax) || 0);
        img.style.setProperty("--py", clamp(offset, -30, 30).toFixed(1) + "px");
      });

      if (timeline && timelineFill) {
        const rect = timeline.getBoundingClientRect();
        const p = clamp((innerHeight * 0.62 - rect.top) / rect.height, 0, 1);
        timelineFill.style.height = (p * 100).toFixed(1) + "%";
      }
    };

    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ---------------- LOCAL AI CHAT ---------------- */
  function initChat() {
    const windowEl = document.getElementById("chat-window");
    const form = document.getElementById("chat-form");
    const input = document.getElementById("chat-input");
    if (!windowEl || !form || !input) return;

    const knowledge = [
      {
        keys: ["qui", "profil", "aurel", "presente", "identite", "age", "kiki"],
        answer:
          "Marc-Aurel KIKI est développeur Full-Stack, basé entre Abomey-Calavi et Cotonou (Bénin). Il poursuit une formation en Systèmes Informatiques et Logiciels (SIL) et construit des produits numériques de bout en bout, du modèle de données à la mise en production."
      },
      {
        keys: ["competence", "skill", "stack", "techno", "langage", "maitrise", "sait", "outil"],
        answer:
          "Sa stack principale : PHP 8 (MVC, authentification, PDO), MySQL/MariaDB, JavaScript ES6+, HTML/CSS, la modélisation Merise/UML, C++ et Unity/C#. Il travaille aussi avec Git, VS Code, XAMPP et Vercel."
      },
      {
        keys: ["projet", "realisation", "portfolio", "site", "application", "travaux", "livre"],
        answer:
          "Trois projets sont en production : FAVOUR TERRA Lab (tourisme, culture et territoires du Bénin), DRL Créations (boutique e-commerce avec catalogue et administration) et CODM Gamer — Clan SK (site de recrutement e-sport). Les liens sont dans la section Projets."
      },
      {
        keys: ["contact", "email", "mail", "whatsapp", "discord", "joindre", "parler", "message", "ecrire"],
        answer:
          "Le plus simple : remplir le formulaire de contact — le message part directement sur WhatsApp. Tu peux aussi écrire sur Discord à art3mix15 ou consulter son GitHub (aurelcld15-max/Aurel-KIKI)."
      },
      {
        keys: ["dispo", "disponible", "freelance", "mission", "collaboration", "embauche", "travail", "projet"],
        answer:
          "Oui, Marc-Aurel est disponible pour des collaborations : sites vitrines, applications Full-Stack et intégration d'APIs. Réponse moyenne en moins de 24h."
      },
      {
        keys: ["formation", "etude", "etudiant", "sil", "parcours", "ecole", "diplome"],
        answer:
          "Il est actuellement en formation SIL (Systèmes Informatiques et Logiciels) au Bénin : génie logiciel, bases de données relationnelles, Merise, PHP/SQL et algorithmique en C++. En parallèle, il développe des projets freelance."
      },

      {
        keys: ["benin", "cotonou", "calavi", "localisation", "habite", "adresse"],
        answer:
          "Il est basé entre Abomey-Calavi et Cotonou, au Bénin (fuseau Africa/Porto-Novo). Il travaille à distance et collabore avec des équipes partout."
      },
      {
        keys: ["aide", "question", "peux", "faire", "astuce"],
        answer:
          "Tu peux me demander : « Qui est Aurel ? », « Quelles sont ses compétences ? », « Quels projets a-t-il livrés ? », « Est-il disponible ? » ou « Comment le contacter ? »."
      }
    ];

    const fallback =
      "Je n'ai pas encore cette information dans ma mémoire locale. Essaie : « Qui est Aurel ? », « Ses compétences », « Ses projets », « Est-il disponible ? » ou « Le contacter ».";

    const normalize = (text) =>
      text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9\s]/g, " ");

    const answerFor = (question) => {
      const q = normalize(question);
      if (!q.trim()) return fallback;
      let best = null;
      let score = 0;
      knowledge.forEach((entry) => {
        let s = 0;
        entry.keys.forEach((key) => {
          if (q.includes(key)) s += key.length > 4 ? 2 : 1;
        });
        if (s > score) {
          score = s;
          best = entry;
        }
      });
      return best ? best.answer : fallback;
    };

    const scrollBottom = () => {
      windowEl.scrollTop = windowEl.scrollHeight;
    };

    const addMessage = (text, who) => {
      const msg = document.createElement("div");
      msg.className = "chat-msg chat-msg--" + who;

      const avatar = document.createElement("span");
      avatar.className = "chat-avatar";
      avatar.textContent = who === "bot" ? "AI" : "M";

      const bubble = document.createElement("p");
      bubble.className = "chat-bubble";
      bubble.textContent = text;

      msg.append(avatar, bubble);
      windowEl.appendChild(msg);
      scrollBottom();
      return msg;
    };

    const addTyping = () => {
      const msg = document.createElement("div");
      msg.className = "chat-msg chat-msg--bot";

      const avatar = document.createElement("span");
      avatar.className = "chat-avatar";
      avatar.textContent = "AI";

      const bubble = document.createElement("p");
      bubble.className = "chat-bubble";
      const typing = document.createElement("span");
      typing.className = "chat-typing";
      typing.innerHTML = "<span></span><span></span><span></span>";
      bubble.appendChild(typing);

      msg.append(avatar, bubble);
      windowEl.appendChild(msg);
      scrollBottom();
      return msg;
    };

    let busy = false;

    const ask = (raw) => {
      const question = (raw || "").trim();
      if (!question || busy) return;
      busy = true;

      addMessage(question, "user");
      input.value = "";

      const typing = addTyping();
      const reply = answerFor(question);

      window.setTimeout(() => {
        typing.remove();
        addMessage(reply, "bot");
        busy = false;
        input.focus({ preventScroll: true });
      }, reduce ? 120 : 680 + Math.random() * 520);
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      ask(input.value);
    });

    document.querySelectorAll("[data-question]").forEach((button) => {
      button.addEventListener("click", () => {
        ask(button.getAttribute("data-question") || button.textContent || "");
      });
    });
  }

  /* ---------------- CONTACT FORM ---------------- */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const get = (name) => {
        const field = form.elements.namedItem(name);
        return field ? String(field.value || "").trim() : "";
      };

      const name = get("name");
      const email = get("email");
      const subject = get("subject");
      const message = get("message");
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !subject || !message || !emailOk) {
        feedback.classList.add("error");
        feedback.textContent =
          !emailOk && email
            ? "Merci d'indiquer une adresse e-mail valide."
            : "Merci de remplir tous les champs obligatoires.";
        return;
      }

      const body = [
        "Bonjour Marc-Aurel,",
        "",
        "Je vous contacte depuis votre portfolio au sujet d'un projet.",
        "",
        "Nom : " + name,
        "Adresse e-mail : " + email,
        "Type de projet : " + subject,
        "",
        "Message :",
        message,
        "",
        "Cordialement,",
        name
      ].join("\n");

      feedback.classList.remove("error");
      feedback.textContent = "Ouverture de WhatsApp avec votre message prêt à envoyer…";

      const url = "https://wa.me/22961060160?text=" + encodeURIComponent(body);
      const win = window.open(url, "_blank", "noopener,noreferrer");
      if (!win) window.location.href = url;
    });
  }

  /* ---------------- CLOCK ---------------- */
  function initClock() {
    const targets = ["clock", "footer-clock", "menu-clock", "hero-clock"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!targets.length) return;

    const fmt = new Intl.DateTimeFormat("fr-FR", {
      timeZone: "Africa/Porto-Novo",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });

    const update = () => {
      let value;
      try {
        value = fmt.format(new Date());
      } catch (err) {
        value = new Date().toLocaleTimeString("fr-FR");
      }
      targets.forEach((el) => {
        el.textContent = value;
      });
    };

    update();
    window.setInterval(update, 1000);
  }


})();
