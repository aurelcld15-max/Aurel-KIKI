/**
 * Portfolio Marc-Aurel KIKI — behaviour
 * - sticky header
 * - scroll-driven laptop OPEN (hero) / CLOSE (contact)
 * - ambient canvas (jade particle field)
 * - scroll reveal
 * - local time (Cotonou)
 */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smoothstep(a, b, t) { t = clamp((t - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }

  /* ---------- header ---------- */
  function initHeader() {
    var header = document.getElementById('site-header');
    if (!header) return;
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 10); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- ambient canvas ---------- */
  function makeCanvas(canvasId, opts) {
    var canvas = document.getElementById(canvasId);
    if (!canvas) return null;
    var ctx = canvas.getContext('2d');
    if (!ctx) return null;
    var w = 0, h = 0, dpr = 1, raf = 0, particles = [];
    var mouse = { x: -9999, y: -9999 };
    var o = opts || {};
    var dark = !!o.dark;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      var rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function makeParticles() {
      particles = [];
      var count = Math.round(clamp((w * h) / 14000, 40, 95));
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w, y: Math.random() * h,
          r: 1.2 + Math.random() * 2.2,
          vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
          a: 0.16 + Math.random() * 0.32
        });
      }
    }
    function drawBlob(x, y, r, color) {
      var grad = ctx.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, color);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      var g = ctx.createLinearGradient(0, 0, w * 0.6, h);
      if (dark) {
        g.addColorStop(0, '#101816'); g.addColorStop(0.55, '#132420'); g.addColorStop(1, '#0f1513');
      } else {
        g.addColorStop(0, '#f2f6f3'); g.addColorStop(0.55, '#d9efe5'); g.addColorStop(1, '#eef4f1');
      }
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);

      if (dark) {
        drawBlob(w * 0.7, h * 0.35, Math.min(w, h) * 0.42, 'rgba(70, 200, 150, 0.16)');
        drawBlob(w * 0.25, h * 0.7, Math.min(w, h) * 0.30, 'rgba(90, 190, 150, 0.10)');
      } else {
        drawBlob(w * 0.18, h * 0.28, Math.min(w, h) * 0.34, 'rgba(120, 210, 175, 0.22)');
        drawBlob(w * 0.78, h * 0.32, Math.min(w, h) * 0.30, 'rgba(90, 195, 160, 0.18)');
        drawBlob(w * 0.52, h * 0.72, Math.min(w, h) * 0.28, 'rgba(160, 220, 195, 0.18)');
      }

      var lineCol = dark ? '60, 180, 135' : '30, 130, 95';
      var dotCol = dark ? '140, 225, 190' : '26, 120, 88';
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x, dy = p.y - q.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            var alpha = (1 - dist / 140) * (dark ? 0.12 : 0.16);
            ctx.strokeStyle = 'rgba(' + lineCol + ',' + alpha.toFixed(3) + ')';
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      for (var k = 0; k < particles.length; k++) {
        var pt = particles[k];
        ctx.beginPath(); ctx.fillStyle = 'rgba(' + dotCol + ',' + pt.a.toFixed(3) + ')';
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
      }
    }
    function step() {
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < -20) p.x = w + 20; if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20; if (p.y > h + 20) p.y = -20;
        var dx = p.x - mouse.x, dy = p.y - mouse.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120 && dist > 0.1) { p.x += (dx / dist) * 0.35; p.y += (dy / dist) * 0.35; }
      }
      draw(); raf = window.requestAnimationFrame(step);
    }
    function start() {
      resize(); makeParticles(); draw();
      if (!reduce.matches) raf = window.requestAnimationFrame(step);
    }
    function onMove(e) { var rect = canvas.getBoundingClientRect(); mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top; }
    function onLeave() { mouse.x = -9999; mouse.y = -9999; }
    window.addEventListener('resize', function () { var ow = w, oh = h; resize(); if (Math.abs(ow - w) > 80 || Math.abs(oh - h) > 80) { makeParticles(); if (reduce.matches) draw(); } });
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseout', onLeave, { passive: true });
    reduce.addEventListener('change', function () { window.cancelAnimationFrame(raf); if (reduce.matches) { draw(); } else { raf = window.requestAnimationFrame(step); } });
    start();
    return {
      redraw: draw,
      setDark: function (v) { dark = !!v; draw(); }
    };
  }

  /* ---------- scroll-driven HERO (laptop opens) ---------- */
  function initHeroStage() {
    var section = document.getElementById('hero-stage');
    var copy = document.getElementById('hero-copy');
    var wordmark = document.getElementById('screen-wordmark');
    var hint = document.getElementById('hero-scroll-hint');
    if (!section || !copy) return;

    function update() {
      var rect = section.getBoundingClientRect();
      var vh = window.innerHeight || 1;
      var total = Math.max(rect.height - vh, 1);
      var scrolled = clamp(-rect.top, 0, total);
      var p = scrolled / total; // 0..1

      if (reduce.matches) {
        // static: laptop open, copy visible
        section.style.setProperty('--lid-angle', '0deg');
        section.style.setProperty('--laptop-scale', '0.92');
        section.style.setProperty('--laptop-y', '10vh');
        section.style.setProperty('--shadow-scale', '1');
        section.style.setProperty('--shadow-opacity', '0.35');
        copy.style.opacity = '1';
        copy.style.transform = 'none';
        if (wordmark) { wordmark.style.opacity = '0.12'; wordmark.style.transform = 'translate(-50%, -50%)'; }
        if (hint) hint.style.opacity = '1';
        return;
      }

      // lid opens: -78deg -> 0deg
      var lid = lerp(-78, 0, smoothstep(0.02, 0.58, p));
      // scale up and lift
      var scale = lerp(0.56, 1.0, smoothstep(0.0, 0.62, p));
      var y = lerp(26, 8, smoothstep(0.0, 0.62, p)); // vh
      // copy fades out as it opens
      var copyOpacity = 1 - smoothstep(0.10, 0.40, p);
      var copyY = lerp(0, -40, smoothstep(0.10, 0.45, p));
      // wordmark appears on the "screen area" once open
      var wordOpacity = smoothstep(0.48, 0.72, p) * (1 - smoothstep(0.88, 1.0, p) * 0.35);
      var wordY = lerp(12, 0, smoothstep(0.48, 0.72, p));
      // hint
      var hintOpacity = 1 - smoothstep(0.0, 0.12, p);
      // shadow
      var shadowScale = lerp(0.75, 1.05, smoothstep(0.0, 0.6, p));
      var shadowOpacity = lerp(0.25, 0.45, smoothstep(0.0, 0.6, p));

      section.style.setProperty('--lid-angle', lid.toFixed(2) + 'deg');
      section.style.setProperty('--laptop-scale', scale.toFixed(3));
      section.style.setProperty('--laptop-y', y.toFixed(2) + 'vh');
      section.style.setProperty('--shadow-scale', shadowScale.toFixed(3));
      section.style.setProperty('--shadow-opacity', shadowOpacity.toFixed(3));

      copy.style.opacity = copyOpacity.toFixed(3);
      copy.style.transform = 'translate3d(0,' + copyY.toFixed(1) + 'px,0)';
      copy.style.pointerEvents = copyOpacity < 0.05 ? 'none' : '';

      if (wordmark) {
        wordmark.style.opacity = wordOpacity.toFixed(3);
        wordmark.style.transform = 'translate(-50%, calc(-50% + ' + wordY.toFixed(1) + 'px))';
      }
      if (hint) { hint.style.opacity = hintOpacity.toFixed(3); }
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { update(); ticking = false; });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* ---------- scroll-driven CLOSE (laptop closes) ---------- */
  function initCloseStage() {
    var section = document.getElementById('closing');
    var copy = document.getElementById('close-copy');
    if (!section || !copy) return;

    function update() {
      var rect = section.getBoundingClientRect();
      var vh = window.innerHeight || 1;
      var total = Math.max(rect.height - vh, 1);
      var scrolled = clamp(-rect.top, 0, total);
      var p = scrolled / total; // 0..1

      if (reduce.matches) {
        section.style.setProperty('--close-lid-angle', '0deg');
        section.style.setProperty('--close-laptop-scale', '0.82');
        section.style.setProperty('--close-laptop-y', '10vh');
        copy.style.opacity = '1';
        copy.style.transform = 'none';
        return;
      }

      // Laptop starts open, closes toward the end
      var lid = lerp(-6, -78, smoothstep(0.30, 0.88, p));
      var scale = lerp(0.88, 0.58, smoothstep(0.30, 0.90, p));
      var y = lerp(10, 24, smoothstep(0.30, 0.90, p)); // vh

      // Copy fades in at start, stays, fades slightly at very end
      var copyOpacity = smoothstep(0.02, 0.22, p) * (1 - smoothstep(0.86, 0.98, p) * 0.6);
      var copyY = lerp(28, 0, smoothstep(0.02, 0.22, p));

      var shadowScale = lerp(1.0, 0.7, smoothstep(0.30, 0.88, p));
      var shadowOpacity = lerp(0.45, 0.2, smoothstep(0.30, 0.88, p));

      section.style.setProperty('--close-lid-angle', lid.toFixed(2) + 'deg');
      section.style.setProperty('--close-laptop-scale', scale.toFixed(3));
      section.style.setProperty('--close-laptop-y', y.toFixed(2) + 'vh');

      var shadow = document.getElementById('close-laptop-shadow');
      if (shadow) {
        shadow.style.transform = 'scaleX(' + shadowScale.toFixed(3) + ')';
        shadow.style.opacity = shadowOpacity.toFixed(3);
      }

      copy.style.opacity = copyOpacity.toFixed(3);
      copy.style.transform = 'translate3d(0,' + copyY.toFixed(1) + 'px,0)';
      copy.style.pointerEvents = copyOpacity < 0.05 ? 'none' : '';
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { update(); ticking = false; });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (reduce.matches || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- local time (Cotonou) ---------- */
  function initClock() {
    var el = document.getElementById('local-time');
    if (!el) return;
    function tick() {
      try {
        var fmt = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Africa/Porto-Novo', hour: '2-digit', minute: '2-digit' });
        el.textContent = 'Heure locale — ' + fmt.format(new Date()) + ' (Cotonou)';
      } catch (e) { el.textContent = 'Heure locale — Cotonou'; }
    }
    tick();
    setInterval(tick, 20000);
  }

  /* ---------- smooth anchors ---------- */
  function initAnchors() {
    if (reduce.matches) return;
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (!id || id === '#') return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        var header = document.getElementById('site-header');
        var offset = header ? header.offsetHeight + 16 : 80;
        var top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
        history.pushState(null, '', id);
      });
    });
  }

  /* ---------- theme toggle ---------- */
  function initTheme(onChange) {
    var btn = document.getElementById('theme-toggle');
    var root = document.documentElement;
    var stored = null;
    try { stored = localStorage.getItem('theme'); } catch (e) {}
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var dark = stored ? stored === 'dark' : prefersDark;

    function apply(isDark, save) {
      root.classList.toggle('dark', isDark);
      root.setAttribute('data-theme', isDark ? 'dark' : 'light');
      root.style.colorScheme = isDark ? 'dark' : 'light';
      if (btn) {
        btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
        btn.setAttribute('aria-label', isDark ? 'Basculer en mode clair' : 'Basculer en mode sombre');
      }
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', isDark ? '#0f1513' : '#eef2ee');
      if (save) { try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) {} }
      if (onChange) onChange(isDark);
    }
    apply(dark, false);
    if (btn) btn.addEventListener('click', function () { apply(!root.classList.contains('dark'), true); });

    if (!stored && window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var handler = function (e) {
        var saved = null; try { saved = localStorage.getItem('theme'); } catch (err) {}
        if (!saved) apply(e.matches, false);
      };
      if (mq.addEventListener) mq.addEventListener('change', handler);
      else if (mq.addListener) mq.addListener(handler);
    }
  }

  /* ---------- contact form -> WhatsApp ---------- */
  function initContactForm() {
    var form = document.getElementById('contact-form');
    var feedback = document.getElementById('form-feedback');
    if (!form) return;
    // Le formulaire est rendu et géré par React (FrameBorder) : ne pas doubler l'écouteur.
    if (form.dataset && form.dataset.reactHandled) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (form.elements['name'].value || '').trim();
      var email = (form.elements['email'].value || '').trim();
      var subject = (form.elements['subject'].value || '').trim();
      var message = (form.elements['message'].value || '').trim();

      if (!name || !message) {
        if (feedback) { feedback.textContent = 'Merci d’indiquer au moins votre nom et votre message.'; feedback.className = 'form-feedback is-error'; }
        (!name ? form.elements['name'] : form.elements['message']).focus();
        return;
      }
      var text = "Bonjour Marc-Aurel, je suis " + name + ".";
      if (subject) text += "\nSujet : " + subject + ".";
      if (email) text += "\nEmail : " + email;
      text += "\n\n" + message;

      var url = "https://wa.me/22961060160?text=" + encodeURIComponent(text);
      if (feedback) { feedback.textContent = 'Redirection vers WhatsApp…'; feedback.className = 'form-feedback is-success'; }
      window.open(url, '_blank', 'noopener');
      form.reset();
    });
  }

  function init() {
    if (window.__portfolioInit) return;
    window.__portfolioInit = true;
    initHeader();
    var heroCanvas = makeCanvas('hero-canvas', { dark: false });
    makeCanvas('close-canvas', { dark: true });
    initTheme(function (isDark) { if (heroCanvas && heroCanvas.setDark) heroCanvas.setDark(isDark); });
    initHeroStage();
    initCloseStage();
    initReveal();
    initClock();
    initContactForm();
    initAnchors();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
