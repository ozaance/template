/* =============================================================================
   MAIN.JS - interactions (vanilla, zéro dépendance).
   Les interactions liées au DOM dynamique (galerie, FAQ, compteurs, reveal…)
   sont initialisées sur l'évènement `binder:ready` émis par binder.js, car ces
   sections sont désormais construites en time-slicing après le premier rendu.
============================================================================= */
(function () {
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- Header : ombre au scroll (statique, immédiat) -------------------- */
  const header = $('#header');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* --- Menu mobile (statique, immédiat) --------------------------------- */
  const burger = $('#burger'), nav = $('#nav');
  if (burger && nav) {
    const close = () => { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); };
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', e => { if (e.target.tagName === 'A') close(); });
  }

  /* --- Formulaire de devis (statique, démo : envoi simulé) -------------- */
  const form = $('#devis-form'), success = $('#form-success');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      $$('[required]', form).forEach(f => {
        const bad = !f.value.trim();
        f.style.borderColor = bad ? '#c0392b' : '';
        if (bad) ok = false;
      });
      if (!ok) return;
      const btn = $('button[type="submit"]', form);
      if (btn) { btn.disabled = true; btn.textContent = 'Envoi…'; }
      // ⚠️ DÉMO : aucune donnée n'est réellement envoyée (voir README : Formspree / mailto / backend).
      setTimeout(() => {
        form.querySelectorAll('.field, .form__title, .form__note').forEach(el => el.style.display = 'none');
        if (btn) btn.style.display = 'none';
        if (success) success.hidden = false;
      }, 700);
    });
  }

  /* --- Barre CTA mobile : masquée quand le formulaire est visible ------- */
  const mobar = $('#mobar'), devis = $('#devis');
  if (mobar && devis && 'IntersectionObserver' in window) {
    const mio = new IntersectionObserver((entries) => {
      entries.forEach(en => mobar.classList.toggle('is-hidden', en.isIntersecting));
    }, { threshold: 0.18 });
    mio.observe(devis);
  }

  /* =====================================================================
     Interactions dépendant du DOM construit par binder.js
     ===================================================================== */
  let dynInit = false;
  function initDynamic() {
    if (dynInit) return; dynInit = true;

    /* Scroll reveal */
    const reveals = $$('.reveal');
    if (reduce || !('IntersectionObserver' in window)) {
      reveals.forEach(el => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(en => {
          if (en.isIntersecting) { en.target.classList.add('is-in'); obs.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      reveals.forEach(el => io.observe(el));
    }

    /* FAQ accordéon */
    $$('.faq__item').forEach(item => {
      const q = $('.faq__q', item);
      q && q.addEventListener('click', () => {
        const open = item.classList.toggle('is-open');
        q.setAttribute('aria-expanded', String(open));
      });
    });

    /* Lightbox galerie */
    const lb = $('#lightbox'), lbImg = $('#lightbox-img'), lbCap = $('#lightbox-cap');
    const openLb = (src, cap) => {
      if (!lb) return;
      lbImg.src = src; lbImg.alt = cap || ''; lbCap.textContent = cap || '';
      lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };
    const closeLb = () => {
      if (!lb) return;
      lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };
    $$('.gallery__item').forEach(fig => {
      fig.addEventListener('click', () => openLb(fig.dataset.full, fig.dataset.cap));
    });
    $('#lightbox-close') && $('#lightbox-close').addEventListener('click', closeLb);
    lb && lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

    /* Compteurs animés */
    const counters = $$('.count');
    const runCount = (el) => {
      const to = parseFloat(el.dataset.to) || 0;
      if (reduce) { el.textContent = to; return; }
      const dur = 1400, t0 = performance.now();
      const tick = (now) => {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);      // easeOutCubic
        el.textContent = Math.round(to * eased);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if (counters.length) {
      if (!('IntersectionObserver' in window)) {
        counters.forEach(runCount);
      } else {
        const cio = new IntersectionObserver((entries, obs) => {
          entries.forEach(en => { if (en.isIntersecting) { runCount(en.target); obs.unobserve(en.target); } });
        }, { threshold: 0.6 });
        counters.forEach(c => cio.observe(c));
      }
    }
  }

  document.addEventListener('binder:ready', initDynamic, { once: true });
  // Filet de sécurité si binder.js est absent ou a déjà fini.
  window.addEventListener('load', () => setTimeout(initDynamic, 0));
})();
