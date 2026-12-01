/* =====================================================================
   PORTFOLIO — script.js
   Author : Aishwarya A
   ===================================================================== */

/* ─── 1. STICKY HEADER, SCROLL PROGRESS & ACTIVE SECTION SPY ─────── */
(function initNavbar() {
  const header   = document.getElementById('navbar');
  const progress = document.getElementById('scrollProgress');
  const links    = document.querySelectorAll('#navLinks a');
  const sections = document.querySelectorAll('section[id]');

  if (!header) return;

  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 12);

    if (progress) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    }

    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 130) {
        current = sec.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.toggle('active', current && link.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Lightweight cursor spotlight on studio bezel & dossier panels */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.spotlight-surface').forEach(el => {
      el.addEventListener('pointermove', e => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        el.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }
})();

/* ─── 2. MOBILE NAVIGATION DRAWER ────────────────────────────────── */
(function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  if (!hamburger || !navLinks) return;

  function setMenuState(open) {
    navLinks.classList.toggle('open', open);
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }

  hamburger.addEventListener('click', () => {
    setMenuState(!navLinks.classList.contains('open'));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      setMenuState(false);
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      setMenuState(false);
    }
  });
})();

/* ─── 3. TECHNICAL LEDGER CATEGORY FILTER ────────────────────────── */
(function initSkillFilter() {
  const filterBtns = document.querySelectorAll('[data-skill-filter]');
  const rows       = document.querySelectorAll('.ledger__row[data-category]');

  if (!filterBtns.length || !rows.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-skill-filter');

      filterBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      rows.forEach(row => {
        const match = target === 'all' || row.getAttribute('data-category') === target;
        row.classList.toggle('is-hidden', !match);
        if (match) row.classList.add('is-visible');
      });
    });
  });
})();

/* ─── 4. PROJECT PREVIEW LIGHTBOX ────────────────────────────────── */
(function initLightbox() {
  const lightbox      = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxMeta  = document.getElementById('lightboxMeta');
  const triggers      = document.querySelectorAll('[data-lightbox-src]');
  const closeEls      = document.querySelectorAll('[data-lightbox-close]');

  if (!lightbox || !lightboxImage) return;

  let lastTrigger = null;

  function openLightbox(trigger) {
    lastTrigger = trigger;
    const src = trigger.getAttribute('data-lightbox-src') || '';
    const title = trigger.getAttribute('data-lightbox-title') || '';
    const meta = trigger.getAttribute('data-lightbox-meta') || '';

    lightboxImage.src = src;
    lightboxImage.alt = title;
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxMeta)  lightboxMeta.textContent  = meta;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';

    const closeBtn = lightbox.querySelector('.lightbox__close');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImage.src = '';
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  }

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => openLightbox(trigger));
  });

  closeEls.forEach(el => {
    el.addEventListener('click', closeLightbox);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !lightbox.hidden) {
      closeLightbox();
    }
  });
})();

/* ─── 5. COPY EMAIL BUTTON ───────────────────────────────────────── */
(function initCopyEmail() {
  const copyBtn   = document.getElementById('copyEmailBtn');
  const copyLabel = document.getElementById('copyEmailLabel');

  if (!copyBtn || !copyLabel) return;

  let resetTimer = null;

  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.getAttribute('data-email') || '';
    try {
      await navigator.clipboard.writeText(email);
      copyLabel.textContent = 'Email Copied';
    } catch {
      copyLabel.textContent = email;
    }

    if (resetTimer) clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      copyLabel.textContent = 'Copy Email';
    }, 2200);
  });
})();

/* ─── 6. BACK TO TOP ─────────────────────────────────────────────── */
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ─── 7. SCROLL REVEAL ───────────────────────────────────────────── */
(function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );

  targets.forEach(el => io.observe(el));
})();

/* ─── 8. FOOTER YEAR & SMOOTH ANCHORS ────────────────────────────── */
(function initUtilities() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });
})();

/* ─── 9. KINETIC / MOVABLE TYPOGRAPHY ────────────────────────────── */
(function initKineticTypography() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* A. Split Hero Title into interactive movable characters with wave hover */
  document.querySelectorAll('[data-kinetic-chars="true"]').forEach(el => {
    const rawText = (el.textContent || '').trim();
    if (!rawText) return;

    el.setAttribute('aria-label', rawText);
    el.textContent = '';

    const chars = [];
    Array.from(rawText).forEach((ch, idx) => {
      if (ch === ' ') {
        const space = document.createElement('span');
        space.className = 'k-space';
        space.setAttribute('aria-hidden', 'true');
        space.innerHTML = '&nbsp;';
        el.appendChild(space);
        return;
      }

      const mask = document.createElement('span');
      mask.className = 'k-char-mask';
      mask.setAttribute('aria-hidden', 'true');

      const span = document.createElement('span');
      span.className = 'k-char';
      span.textContent = ch;
      if (!reducedMotion) {
        span.style.transitionDelay = `${idx * 28}ms`;
      } else {
        span.classList.add('is-in');
      }

      mask.appendChild(span);
      el.appendChild(mask);
      chars.push(span);
    });

    if (!reducedMotion) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          chars.forEach(c => c.classList.add('is-in'));
          setTimeout(() => {
            chars.forEach(c => { c.style.transitionDelay = '0ms'; });
          }, chars.length * 28 + 480);
        });
      });

      chars.forEach((span, i) => {
        span.addEventListener('mouseenter', () => {
          span.classList.add('is-hovered');
          if (chars[i - 1]) chars[i - 1].classList.add('is-neighbor');
          if (chars[i + 1]) chars[i + 1].classList.add('is-neighbor');
        });
        span.addEventListener('mouseleave', () => {
          span.classList.remove('is-hovered');
          if (chars[i - 1]) chars[i - 1].classList.remove('is-neighbor');
          if (chars[i + 1]) chars[i + 1].classList.remove('is-neighbor');
        });
      });
    }
  });

  /* B. Rotating focus phrase in hero lead */
  const rotator = document.querySelector('.kinetic-rotator');
  if (rotator && !reducedMotion) {
    const words = Array.from(rotator.querySelectorAll('.kinetic-rotator__word'));
    if (words.length > 1) {
      let current = 0;
      let paused = false;

      rotator.addEventListener('mouseenter', () => { paused = true; });
      rotator.addEventListener('mouseleave', () => { paused = false; });

      setInterval(() => {
        if (paused) return;
        const prev = words[current];
        current = (current + 1) % words.length;
        const next = words[current];

        prev.classList.remove('is-active');
        prev.classList.add('is-exit');
        next.classList.remove('is-exit');
        next.classList.add('is-active');

        setTimeout(() => prev.classList.remove('is-exit'), 460);
      }, 3000);
    }
  }

  /* C. Dual-layer vertical roll effect on top navigation links */
  if (!reducedMotion) {
    document.querySelectorAll('#navLinks a').forEach(link => {
      const label = (link.textContent || '').trim();
      if (!label) return;
      link.setAttribute('aria-label', label);
      link.innerHTML =
        `<span class="nav-roll" aria-hidden="true">` +
          `<span class="nav-roll__top">${label}</span>` +
          `<span class="nav-roll__bottom">${label}</span>` +
        `</span>`;
    });
  }

  /* D. Masked staggered word reveal on section titles */
  const wordHeadings = document.querySelectorAll('[data-kinetic-words="true"]');
  if (wordHeadings.length) {
    const splitWords = heading => {
      const raw = (heading.textContent || '').trim();
      if (!raw) return [];
      heading.setAttribute('aria-label', raw);
      heading.textContent = '';

      const spans = [];
      const parts = raw.split(/\s+/);
      parts.forEach((word, i) => {
        const mask = document.createElement('span');
        mask.className = 'k-word-mask';
        mask.setAttribute('aria-hidden', 'true');

        const inner = document.createElement('span');
        inner.className = 'k-word';
        inner.textContent = word;
        if (!reducedMotion) {
          inner.style.transitionDelay = `${i * 55}ms`;
        } else {
          inner.classList.add('is-in');
        }

        mask.appendChild(inner);
        heading.appendChild(mask);
        if (i < parts.length - 1) {
          heading.appendChild(document.createTextNode(' '));
        }
        spans.push(inner);
      });
      return spans;
    };

    const headingMap = new Map();
    wordHeadings.forEach(h => headingMap.set(h, splitWords(h)));

    if (!reducedMotion && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const spans = headingMap.get(entry.target) || [];
              spans.forEach(s => s.classList.add('is-in'));
              setTimeout(() => {
                spans.forEach(s => { s.style.transitionDelay = '0ms'; });
              }, spans.length * 55 + 480);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      wordHeadings.forEach(h => io.observe(h));
    } else {
      headingMap.forEach(spans => spans.forEach(s => s.classList.add('is-in')));
    }
  }
})();

