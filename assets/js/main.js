/* =========================================================
   Marc-Aurel KIKI — Portfolio interactions
   Vanilla JS. Crafted micro-interactions, no dependencies.
   ========================================================= */

(function () {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const lerp = (a, b, t) => a + (b - a) * t;

  document.addEventListener("DOMContentLoaded", () => {
    initLoader();
    initCursor();
    initMenu();
    initRoleRotator();
    initReveal();
    initCounters();
    initScrollEngine();
    initWorkGallery();
    initHeroSpotlight();
    initTilt();
    initModal();
    initContactForm();
    initClock();
  });

  /* ---------------- LOADER ---------------- */
  function initLoader() {
    const loader = document.getElementById("loader");
    if (!loader) {
      root.classList.add("is-loaded");
      return;
    }

    const fill = document.getElementById("loader-fill");
    const count = document.getElementById("loader-count");
    const statusEl = document.getElementById("loader-status");
    const statuses = [
      "Initialisation de l'atelier",
      "Chargement des projets",
      "Calibrage des animations",
      "Bienvenue."
    ];
    const MIN_DURATION = 3000;
    let finished = false;

    document.body.classList.add("is-loading");

    function finish() {
      if (finished) return;
      finished = true;
      if (count) count.textContent = "100";
      if (fill) fill.style.width = "100%";
      root.classList.add("is-loaded");
      loader.classList.add("done");
      document.body.classList.remove("is-loading");
      window.setTimeout(() => {
        loader.style.display = "none";
      }, 950);
    }

    if (reduceMotion) {
      if (count) count.textContent = "100";
      if (fill) fill.style.width = "100%";
      if (statusEl) statusEl.textContent = statuses[statuses.length - 1];
      window.setTimeout(finish, MIN_DURATION);
      return;
    }

    const start = performance.now();
    let lastStatus = -1;

    function tick(now) {
      const progress = clamp((now - start) / MIN_DURATION, 0, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (count) count.textContent = String(Math.floor(eased * 100));
      if (fill) fill.style.width = (eased * 100) + "%";

      if (statusEl) {
        const statusIndex = Math.min(statuses.length - 1, Math.floor(progress * statuses.length));
        if (statusIndex !== lastStatus) {
          lastStatus = statusIndex;
          statusEl.textContent = statuses[statusIndex];
        }
      }

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        window.setTimeout(finish, 220);
      }
    }

    requestAnimationFrame(tick);

    // Fail-safe: never trap the page behind the loader.
    window.setTimeout(finish, MIN_DURATION + 2000);
  }

  /* ---------------- CUSTOM CURSOR ---------------- */
  function initCursor() {
    const ring = document.getElementById("cursor");
    const dot = document.getElementById("cursor-dot");
    const label = document.getElementById("cursor-label");
    if (!ring || !dot) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer || reduceMotion) return;

    document.body.classList.add("has-cursor");

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let visible = false;

    document.addEventListener("mousemove", (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
      }
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    });

    function render() {
      ringX = lerp(ringX, mouseX, 0.18);
      ringY = lerp(ringY, mouseY, 0.18);
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(render);
    }
    requestAnimationFrame(render);

    const interactive = "a, button, input, select, textarea, .service, .work-card";

    document.addEventListener("mouseover", (event) => {
      const target = event.target.closest(interactive);
      if (!target) return;
      ring.classList.add("is-hover");
      const text = target.getAttribute("data-cursor-label");
      if (text && label) label.textContent = text;
      else if (label) label.textContent = "";
    });

    document.addEventListener("mouseout", (event) => {
      const target = event.target.closest(interactive);
      if (!target) return;
      const to = event.relatedTarget;
      if (to && target.contains(to)) return;
      ring.classList.remove("is-hover");
      if (label) label.textContent = "";
    });

    document.addEventListener("mousedown", () => ring.classList.add("is-down"));
    document.addEventListener("mouseup", () => ring.classList.remove("is-down"));
    document.addEventListener("mouseleave", () => {
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    });
    document.addEventListener("mouseenter", () => {
      ring.style.opacity = "";
      dot.style.opacity = "";
    });

    initMagnetic();
  }

  /* ---------------- MAGNETIC ELEMENTS ---------------- */
  function initMagnetic() {
    if (reduceMotion) return;
    const strength = 0.28;

    document.querySelectorAll(".magnetic").forEach((element) => {
      element.addEventListener("mousemove", (event) => {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * strength;
        const y = (event.clientY - rect.top - rect.height / 2) * strength;
        element.style.transform = `translate(${x}px, ${y}px)`;
      });
      element.addEventListener("mouseleave", () => {
        element.style.transform = "";
      });
    });
  }

  /* ---------------- MENU ---------------- */
  function initMenu() {
    const toggle = document.getElementById("menu-toggle");
    const overlay = document.getElementById("menu-overlay");
    const menuClose = document.getElementById("menu-close");
    if (!toggle || !overlay) return;

    function close() {
      document.body.classList.remove("menu-open");
      overlay.classList.remove("open");
      overlay.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Ouvrir le menu");
    }

    function open() {
      document.body.classList.add("menu-open");
      overlay.classList.add("open");
      overlay.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Fermer le menu");
    }

    toggle.addEventListener("click", () => {
      if (overlay.classList.contains("open")) close();
      else open();
    });

    if (menuClose) menuClose.addEventListener("click", close);

    overlay.querySelectorAll("[data-menu-link], a").forEach((link) => {
      link.addEventListener("click", close);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
  }

  /* ---------------- ROLE ROTATOR ---------------- */
  function initRoleRotator() {
    const target = document.getElementById("role-rotate");
    if (!target) return;

    const roles = (target.getAttribute("data-roles") || "")
      .split("|")
      .map((role) => role.trim())
      .filter(Boolean);

    if (roles.length < 2 || reduceMotion) return;

    // Build the new word letter by letter so each character can animate in
    // with its own rainbow tint before settling on the accent colour.
    function renderRole(text) {
      const letters = Array.from(text.replace(/\s+/g, ""));
      const total = Math.max(1, letters.length);
      let letterIndex = 0;

      target.textContent = "";

      text.split(/\s+/).forEach((word, wordIndex, words) => {
        const wordEl = document.createElement("span");
        wordEl.className = "role-word";

        Array.from(word).forEach((char) => {
          const span = document.createElement("span");
          span.className = "role-letter";
          span.textContent = char;
          span.style.setProperty("--hue", Math.round((letterIndex / total) * 300) + 15);
          span.style.animationDelay = letterIndex * 45 + "ms";
          wordEl.appendChild(span);
          letterIndex += 1;
        });

        target.appendChild(wordEl);
        if (wordIndex < words.length - 1) {
          target.appendChild(document.createTextNode(" "));
        }
      });
    }

    let index = 0;
    window.setInterval(() => {
      target.classList.add("swap");
      window.setTimeout(() => {
        index = (index + 1) % roles.length;
        renderRole(roles[index]);
        target.classList.remove("swap");
      }, 240);
    }, 3600);
  }

  /* ---------------- REVEAL ON SCROLL ---------------- */
  function initReveal() {
    const reveals = Array.from(document.querySelectorAll(".reveal"));

    function activate(element) {
      const delay = parseInt(element.getAttribute("data-reveal-delay") || "0", 10);
      if (delay && !reduceMotion) element.style.transitionDelay = delay + "ms";
      element.classList.add("in");

      element.querySelectorAll(".skill-row").forEach((row) => {
        const fill = row.querySelector(".skill-fill");
        const value = row.getAttribute("data-progress");
        if (fill && value) {
          window.setTimeout(() => {
            fill.style.width = value + "%";
          }, reduceMotion ? 0 : 120);
        }
      });
    }

    if (reduceMotion || !("IntersectionObserver" in window)) {
      reveals.forEach(activate);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          activate(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    reveals.forEach((element) => observer.observe(element));
  }

  /* ---------------- COUNTERS ---------------- */
  function initCounters() {
    const counters = Array.from(document.querySelectorAll("[data-count]"));
    if (!counters.length) return;

    function animate(counter) {
      if (counter.dataset.animated) return;
      counter.dataset.animated = "true";
      const target = Number(counter.getAttribute("data-count")) || 0;

      if (reduceMotion) {
        counter.textContent = String(target);
        return;
      }

      const duration = 1500;
      const start = performance.now();

      function step(now) {
        const progress = clamp((now - start) / duration, 0, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = String(Math.round(eased * target));
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    if (!("IntersectionObserver" in window)) {
      counters.forEach(animate);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animate(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((counter) => observer.observe(counter));
  }

  /* ---------------- SCROLL ENGINE ---------------- */
  function initScrollEngine() {
    const header = document.getElementById("site-header");
    const progress = document.getElementById("scroll-progress");
    const timeline = document.getElementById("timeline");
    const timelineFill = document.getElementById("timeline-fill");
    const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));
    const sections = Array.from(document.querySelectorAll("main section[id], section#top"));
    const navLinks = Array.from(document.querySelectorAll(".main-nav a[href^='#']"));

    let ticking = false;

    function frame() {
      ticking = false;
      const y = window.scrollY;
      const docHeight = root.scrollHeight - window.innerHeight;

      if (progress) {
        progress.style.width = (docHeight > 0 ? (y / docHeight) * 100 : 0) + "%";
      }

      if (header) header.classList.toggle("scrolled", y > 40);

      // Active nav link
      if (sections.length) {
        const threshold = window.innerHeight * 0.42;
        let activeId = sections[0].id;
        sections.forEach((section) => {
          if (section.getBoundingClientRect().top <= threshold) {
            activeId = section.id;
          }
        });
        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === "#" + activeId;
          link.classList.toggle("active", isActive);
          if (isActive) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }

      // Parallax
      if (!reduceMotion && parallaxEls.length) {
        parallaxEls.forEach((element) => {
          const speed = parseFloat(element.getAttribute("data-parallax")) || 0;
          const rect = element.getBoundingClientRect();
          const offset = rect.top + rect.height / 2 - window.innerHeight / 2;
          element.style.transform = `translate3d(0, ${(offset * speed).toFixed(2)}px, 0)`;
        });
      }

      // Timeline draw
      if (timeline && timelineFill) {
        const rect = timeline.getBoundingClientRect();
        const p = clamp((window.innerHeight * 0.78 - rect.top) / rect.height, 0, 1);
        timelineFill.style.transform = `scaleY(${p})`;
      }
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(frame);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    frame();
  }

  /* ---------------- WORK GALLERY ---------------- */
  function initWorkGallery() {
    const viewport = document.getElementById("work-viewport");
    const prev = document.getElementById("work-prev");
    const next = document.getElementById("work-next");
    const progress = document.getElementById("work-progress");
    const current = document.getElementById("work-current");
    if (!viewport) return;

    function updateProgress() {
      const max = viewport.scrollWidth - viewport.clientWidth;
      const ratio = max > 0 ? viewport.scrollLeft / max : 0;
      if (progress) progress.style.width = Math.max(8, ratio * 100) + "%";
      if (prev) prev.disabled = ratio <= 0.01;
      if (next) next.disabled = ratio >= 0.99;

      if (current) {
        const cards = Array.from(viewport.querySelectorAll(".work-card"));
        const viewLeft = viewport.getBoundingClientRect().left;
        let nearest = 0;
        let min = Infinity;
        cards.forEach((card, i) => {
          const distance = Math.abs(card.getBoundingClientRect().left - viewLeft);
          if (distance < min) {
            min = distance;
            nearest = i;
          }
        });
        current.textContent = String(nearest + 1).padStart(2, "0");
      }
    }

    function cardStep() {
      const card = viewport.querySelector(".work-card");
      if (!card) return viewport.clientWidth * 0.7;
      const styles = window.getComputedStyle(viewport);
      const gap = parseFloat(styles.columnGap || styles.gap) || 16;
      return card.getBoundingClientRect().width + gap;
    }

    if (prev) {
      prev.addEventListener("click", () => {
        viewport.scrollBy({ left: -cardStep(), behavior: reduceMotion ? "auto" : "smooth" });
      });
    }
    if (next) {
      next.addEventListener("click", () => {
        viewport.scrollBy({ left: cardStep(), behavior: reduceMotion ? "auto" : "smooth" });
      });
    }

    let scrollQueued = false;
    viewport.addEventListener(
      "scroll",
      () => {
        if (scrollQueued) return;
        scrollQueued = true;
        requestAnimationFrame(() => {
          scrollQueued = false;
          updateProgress();
        });
      },
      { passive: true }
    );

    // Drag to scroll (mouse / pen). Touch uses native momentum.
    let isDown = false;
    let moved = false;
    let startX = 0;
    let startLeft = 0;

    viewport.addEventListener("pointerdown", (event) => {
      moved = false;
      if (
        event.pointerType === "touch" ||
        (event.target instanceof Element && event.target.closest("a, button"))
      ) {
        return;
      }
      isDown = true;
      startX = event.clientX;
      startLeft = viewport.scrollLeft;
      viewport.classList.add("dragging");
    });

    window.addEventListener("pointermove", (event) => {
      if (!isDown) return;
      const dx = event.clientX - startX;
      if (Math.abs(dx) > 5) moved = true;
      viewport.scrollLeft = startLeft - dx;
    });

    window.addEventListener("pointerup", () => {
      if (!isDown) return;
      isDown = false;
      viewport.classList.remove("dragging");
    });

    viewport.addEventListener(
      "click",
      (event) => {
        if (moved) {
          event.preventDefault();
          event.stopPropagation();
          moved = false;
        }
      },
      true
    );

    viewport.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          viewport.scrollBy({ left: cardStep(), behavior: "smooth" });
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          viewport.scrollBy({ left: -cardStep(), behavior: "smooth" });
        }
      }
    );
    viewport.setAttribute("tabindex", "0");

    updateProgress();
    window.addEventListener("resize", updateProgress);
  }

  function initHeroSpotlight() {
    const hero = document.getElementById("top");
    const spot = document.getElementById("hero-spotlight");
    if (!hero || !spot || reduceMotion) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    let queued = false;
    let x = 0;
    let y = 0;

    function apply() {
      queued = false;
      spot.style.setProperty("--spot-x", x + "px");
      spot.style.setProperty("--spot-y", y + "px");
    }

    hero.addEventListener(
      "pointermove",
      (event) => {
        const rect = hero.getBoundingClientRect();
        x = event.clientX - rect.left;
        y = event.clientY - rect.top;
        if (!queued) {
          queued = true;
          requestAnimationFrame(apply);
        }
      },
      { passive: true }
    );
  }

  function initTilt() {
    if (reduceMotion) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;
    const viewport = document.getElementById("work-viewport");
    const cards = Array.from(document.querySelectorAll(".work-card"));
    if (!cards.length) return;

    function reset(card) {
      card.classList.remove("is-tilting");
      const media = card.querySelector(".work-media");
      if (!media) return;
      media.style.setProperty("--tilt-x", "0deg");
      media.style.setProperty("--tilt-y", "0deg");
      media.style.removeProperty("--gx");
      media.style.removeProperty("--gy");
    }

    cards.forEach((card) => {
      const media = card.querySelector(".work-media");
      if (!media) return;
      let queued = false;
      let px = 0;
      let py = 0;

      function apply() {
        queued = false;
        if (viewport && viewport.classList.contains("dragging")) {
          reset(card);
          return;
        }
        const rect = media.getBoundingClientRect();
        const nx = clamp((px - rect.left) / Math.max(1, rect.width), 0, 1);
        const ny = clamp((py - rect.top) / Math.max(1, rect.height), 0, 1);
        media.style.setProperty("--tilt-x", ((0.5 - ny) * 7).toFixed(2) + "deg");
        media.style.setProperty("--tilt-y", ((nx - 0.5) * 9).toFixed(2) + "deg");
        media.style.setProperty("--gx", (nx * 100).toFixed(1) + "%");
        media.style.setProperty("--gy", (ny * 100).toFixed(1) + "%");
      }

      media.addEventListener(
        "pointermove",
        (event) => {
          if (viewport && viewport.classList.contains("dragging")) return;
          px = event.clientX;
          py = event.clientY;
          card.classList.add("is-tilting");
          if (!queued) {
            queued = true;
            requestAnimationFrame(apply);
          }
        },
        { passive: true }
      );
      media.addEventListener("pointerleave", () => reset(card));
    });

    if (viewport) {
      viewport.addEventListener("pointerdown", () => cards.forEach(reset), { passive: true });
    }
  }

  /* ---------------- MODAL ---------------- */
  function initModal() {
    const modal = document.getElementById("project-modal");
    const closeButton = document.getElementById("modal-close");
    const title = document.getElementById("modal-title");
    const tag = document.getElementById("modal-tag");
    const description = document.getElementById("modal-desc");
    const specs = document.getElementById("modal-specs");
    if (!modal || !closeButton || !title || !tag || !description || !specs) return;

    const projects = {
      favourterralab: {
        tag: "TOURISME, CULTURE & TERRITOIRES",
        title: "FAVOUR TERRA Lab — Territoires du Bénin",
        description:
          "Un laboratoire d'observation qui documente le tourisme, la culture et le potentiel des territoires béninois. Le site rassemble des recherches, des enquêtes et des récits accessibles pour encourager une valorisation respectueuse des patrimoines et des communautés.",
        specs: [
          ["Mission", "Observer, comprendre et partager les réalités locales"],
          ["Contenus", "Territoires, patrimoines, enquêtes et publications"],
          ["Site", "favourterralab.site.je"]
        ]
      },
      drl: {
        tag: "BOUTIQUE EN LIGNE & E-COMMERCE",
        title: "DRL Créations — Boutique en ligne",
        description:
          "Site e-commerce avec un catalogue de produits, des catégories, une recherche et un espace d'administration pour gérer les contenus.",
        specs: [
          ["Fonctionnalités", "Catalogue, catégories, recherche et favoris"],
          ["Administration", "Gestion des créations et des produits"],
          ["Site", "drl-creations.kesug.com"]
        ]
      },
      codm: {
        tag: "RECRUTEMENT & COMMUNAUTÉ CALL OF DUTY: MOBILE",
        title: "Clan SK — Recrutement CODM",
        description:
          "Site officiel de recrutement du clan SK : les joueurs peuvent rejoindre la communauté, gérer leur profil et échanger avec les autres membres.",
        specs: [
          ["Fonctionnalités", "Inscription, profils de joueurs et discussions"],
          ["Communauté", "E-sport et entraide autour de Call of Duty: Mobile"],
          ["Site", "codm.gamer.free"]
        ]
      }
    };

    let lastFocused = null;

    function closeModal() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("menu-open");
      if (lastFocused) lastFocused.focus();
    }

    document.querySelectorAll(".open-modal-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const project = projects[button.getAttribute("data-project")];
        if (!project) return;

        tag.textContent = project.tag;
        title.textContent = project.title;
        description.textContent = project.description;
        specs.replaceChildren();

        project.specs.forEach(([label, value]) => {
          const row = document.createElement("div");
          const strong = document.createElement("strong");
          strong.textContent = label + " : ";
          row.append(strong, document.createTextNode(value));
          specs.append(row);
        });

        lastFocused = button;
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("menu-open");
        closeButton.focus();
      });
    });

    closeButton.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
  }

  /* ---------------- CONTACT FORM ---------------- */
  function initContactForm() {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = form.elements.namedItem("name").value.trim();
      const email = form.elements.namedItem("email").value.trim();
      const subject = form.elements.namedItem("subject").value.trim();
      const message = form.elements.namedItem("message").value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !subject || !message || !emailOk) {
        feedback.classList.add("error");
        feedback.textContent = !emailOk && email
          ? "Merci d'indiquer une adresse e-mail valide."
          : "Merci de remplir tous les champs obligatoires.";
        return;
      }

      const whatsappMessage = [
        "Bonjour Marc-Aurel,",
        "",
        "Je vous contacte depuis votre portfolio au sujet d'un projet.",
        "",
        `Nom : ${name}`,
        `Adresse e-mail : ${email}`,
        `Type de projet : ${subject}`,
        "",
        "Message :",
        message,
        "",
        "Cordialement,",
        name
      ].join("\n");
      const whatsappUrl = `https://wa.me/22961060160?text=${encodeURIComponent(whatsappMessage)}`;

      feedback.classList.remove("error");
      feedback.textContent = "Ouverture de WhatsApp avec votre message prêt à envoyer...";
      window.location.assign(whatsappUrl);
    });
  }

  /* ---------------- LOCAL CLOCK ---------------- */
  function initClock() {
    const clock = document.getElementById("clock");
    if (!clock) return;

    const formatter = new Intl.DateTimeFormat("fr-FR", {
      timeZone: "Africa/Porto-Novo",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });

    function update() {
      try {
        clock.textContent = formatter.format(new Date());
      } catch (error) {
        clock.textContent = new Date().toLocaleTimeString("fr-FR");
      }
    }

    update();
    window.setInterval(update, 1000);
  }
})();
