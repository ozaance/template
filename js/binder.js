/* =============================================================================
   BINDER.JS - applique CONFIG (config.js) à la page.
   Ne pas modifier pour changer de métier : tout se pilote depuis config.js.
   Perf : le hero est lié immédiatement ; les sections sous la ligne de flottaison
   sont construites en time-slicing après le 1er rendu (LCP rapide, TBT bas).
============================================================================= */
(function () {
  const C = window.CONFIG || {};

  /* --- Helpers ----------------------------------------------------------- */
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), C);
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const stars = (n) => '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n);
  const initials = (name) => (name || '').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();

  /* --- Icônes SVG (stroke) ---------------------------------------------- */
  const ICONS = {
    stairs:  '<path d="M3 20h4v-4h4v-4h4V8h4V4"/>',
    closet:  '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M9 12h.01M15 12h.01"/>',
    kitchen: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 10h18M8 4v6M8 14v.01"/>',
    door:    '<path d="M4 21V3h12v18M16 3l4 2v16h-4"/><path d="M12 12h.01"/>',
    chair:   '<path d="M6 10V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v5M6 10h12M6 10l-1 8M18 10l1 8M8 14h8"/>',
    restore: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    check:   '<path d="M20 6 9 17l-5-5"/>',
  };
  const svg = (paths, cls = 'ico') =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

  /* --- 1. Thème (CSS custom properties) --------------------------------- */
  if (C.theme) {
    const r = document.documentElement.style;
    if (C.theme.accent)      r.setProperty('--accent', C.theme.accent);
    if (C.theme.accentDark)  r.setProperty('--accent-dark', C.theme.accentDark);
    if (C.theme.ink)         r.setProperty('--ink', C.theme.ink);
    if (C.theme.fontDisplay) r.setProperty('--font-display', C.theme.fontDisplay);
  }
  document.title = `${C.entreprise || ''} - ${(C.metier || '').replace(/·/g, '·')} ${C.ville ? 'à ' + C.ville.split(' ')[0] : ''}`.trim();

  /* --- 2. Liaisons texte simples (data-bind) ---------------------------- */
  C.brand = { initials: initials(C.entreprise) };
  $$('[data-bind]').forEach(el => {
    const v = get(el.getAttribute('data-bind'));
    if (v != null && v !== '') el.textContent = v;
  });

  /* --- 3. Images (data-bind-src) ---------------------------------------- */
  $$('[data-bind-src]').forEach(el => {
    const v = get(el.getAttribute('data-bind-src'));
    if (v) el.src = v;
    if (el === $('.hero__media img') && C.hero) el.alt = C.hero.imageAlt || '';
  });

  /* --- 4. Liens (data-bind-href : tel / mailto / whatsapp) -------------- */
  $$('[data-bind-href]').forEach(el => {
    const t = el.getAttribute('data-bind-href');
    if (t === 'tel'    && C.telephoneRaw) el.href = 'tel:' + C.telephoneRaw;
    if (t === 'mailto' && C.email)        el.href = 'mailto:' + C.email;
    if (t === 'whatsapp') {
      const num = String(C.whatsapp || C.telephoneRaw || '').replace(/[^0-9]/g, '');
      if (num) { el.href = 'https://wa.me/' + num; }
      else     { el.remove(); }   // pas de numéro → on masque le bouton flottant
    }
  });

  /* --- Année du footer (léger, immédiat) -------------------------------- */
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  /* =====================================================================
     Sections sous la ligne de flottaison : construites en étapes.
     ===================================================================== */
  const steps = [];

  /* 5. Bandeau réassurance */
  steps.push(() => {
    const assur = $('#assur-list');
    if (assur && C.reassurance) {
      assur.innerHTML = C.reassurance.map(t =>
        `<span class="assur__item">${svg(ICONS.check)}${esc(t)}</span>`).join('');
    }
  });

  /* 6. Services */
  steps.push(() => {
    const services = $('#services-list');
    if (services && C.services) {
      services.innerHTML = C.services.map(s => `
        <article class="card reveal">
          <div class="card__ico">${svg(ICONS[s.icone] || ICONS.chair, '')}</div>
          <h3>${esc(s.titre)}</h3>
          <p>${esc(s.texte)}</p>
        </article>`).join('');
    }
  });

  /* 7. Galerie réalisations (WebP + srcset + repli JPEG) */
  steps.push(() => {
    const gallery = $('#gallery');
    if (gallery && C.realisations) {
      gallery.innerHTML = C.realisations.map((r, i) => {
        const base = String(r.image).replace(/\.(jpe?g|png)$/i, '');
        const src  = esc(r.image);            // repli grande taille (lightbox aussi)
        const jpg5 = esc(base + '-500.jpg');  // variante mobile
        const wp1  = esc(base + '.webp');      // WebP grande taille
        const wp5  = esc(base + '-500.webp');  // WebP mobile
        const sizes = '(max-width:760px) 82vw, 33vw';
        return `
        <figure class="gallery__item reveal" data-full="${src}" data-cap="${esc(r.legende)}">
          <picture>
            <source type="image/webp" srcset="${wp5} 500w, ${wp1} 1200w" sizes="${sizes}">
            <img src="${src}" srcset="${jpg5} 500w, ${src} 1200w" sizes="${sizes}"
                 alt="${esc(r.legende)}" loading="${i < 2 ? 'eager' : 'lazy'}" width="600" height="450">
          </picture>
          <span class="gallery__zoom" aria-hidden="true">⤢</span>
          <figcaption class="gallery__cap">${esc(r.legende)}</figcaption>
        </figure>`;
      }).join('');
    }
  });

  /* 8. Avis */
  steps.push(() => {
    const avisList = $('#avis-list');
    if (avisList && C.avis) {
      avisList.innerHTML = C.avis.map(a => `
        <article class="avis-card reveal">
          <div class="avis-card__stars">${stars(a.note)}</div>
          <p class="avis-card__text">${esc(a.texte)}</p>
          <div class="avis-card__foot">
            <span class="avis-card__ava">${esc(initials(a.nom))}</span>
            <span class="avis-card__meta"><strong>${esc(a.nom)}</strong><span>${esc(a.ville)}${a.date ? ' · ' + esc(a.date) : ''}</span></span>
            <span class="avis-card__gg"><b>G</b>oogle</span>
          </div>
        </article>`).join('');
    }
  });

  /* 9. Labels / certifications */
  steps.push(() => {
    const labels = $('#labels');
    if (labels && C.labels) {
      labels.innerHTML = C.labels.map(l => `<span class="label">${esc(l)}</span>`).join('');
    }
  });

  /* 10. Processus + compteurs */
  steps.push(() => {
    const procEl = $('#steps');
    if (procEl && C.processus) {
      procEl.innerHTML = C.processus.map(s => `
        <div class="step reveal">
          <div class="step__num">${esc(s.num)}</div>
          <h3>${esc(s.titre)}</h3>
          <p>${esc(s.texte)}</p>
        </div>`).join('');
    }
    const stats = $('#stats');
    if (stats && C.chiffres) {
      stats.innerHTML = C.chiffres.map(c => `
        <div class="stat reveal">
          <div class="stat__val"><span class="count" data-to="${c.valeur}">0</span><span>${esc(c.suffixe || '')}</span></div>
          <div class="stat__label">${esc(c.label)}</div>
        </div>`).join('');
    }
  });

  /* 11. FAQ */
  steps.push(() => {
    const faq = $('#faq-list');
    if (faq && C.faq) {
      faq.innerHTML = C.faq.map(f => `
        <div class="faq__item reveal">
          <button class="faq__q" type="button" aria-expanded="false">${esc(f.q)}</button>
          <div class="faq__a"><div class="faq__a-inner"><p>${esc(f.r)}</p></div></div>
        </div>`).join('');
    }
  });

  /* 12. Points de réassurance du formulaire + 13. Réseaux sociaux */
  steps.push(() => {
    const dp = $('#devis-points');
    if (dp) {
      dp.innerHTML = (C.reassurance || []).slice(0, 4).map(t => `<li>${esc(t)}</li>`).join('');
    }
    const social = $('#footer-social');
    if (social && C.reseaux) {
      const SI = {
        facebook:  '<path d="M13 22v-8h3l.5-3.5H13V8.3c0-1 .3-1.7 1.8-1.7H17V3.4A24 24 0 0 0 14.4 3C11.9 3 10 4.5 10 7.7v2.8H7V14h3v8z"/>',
        instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.25 2.2.42.55.2.95.48 1.37.9.42.42.7.82.9 1.37.17.4.36 1 .42 2.2.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.25 1.8-.42 2.2-.2.55-.48.95-.9 1.37-.42.42-.82.7-1.37.9-.4.17-1 .36-2.2.42-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.8-.25-2.2-.42a3.7 3.7 0 0 1-1.37-.9 3.7 3.7 0 0 1-.9-1.37c-.17-.4-.36-1-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-1.8.42-2.2.2-.55.48-.95.9-1.37.42-.42.82-.7 1.37-.9.4-.17 1-.36 2.2-.42C8.4 2.2 8.8 2.2 12 2.2m0 3.6A6.2 6.2 0 1 0 18.2 12 6.2 6.2 0 0 0 12 5.8m0 10.2A4 4 0 1 1 16 12a4 4 0 0 1-4 4m6.4-10.9a1.44 1.44 0 1 0 1.44 1.44A1.44 1.44 0 0 0 18.4 5.1"/>',
      };
      social.innerHTML = Object.entries(C.reseaux)
        .filter(([k, v]) => v && SI[k])
        .map(([k, v]) => `<a href="${esc(v)}" aria-label="${k}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24">${SI[k]}</svg></a>`)
        .join('');
    }
  });

  /* --- Exécution en time-slicing (tâches courtes, hors chemin du 1er rendu) - */
  let si = 0;
  const pump = () => {
    const t0 = (performance.now ? performance.now() : Date.now());
    do { steps[si++](); }
    while (si < steps.length && (performance.now ? performance.now() : Date.now()) - t0 < 8);
    if (si < steps.length) requestAnimationFrame(pump);
    else document.dispatchEvent(new CustomEvent('binder:ready'));   // DOM dynamique prêt
  };
  if ('requestAnimationFrame' in window) requestAnimationFrame(pump);
  else { steps.forEach(fn => fn()); document.dispatchEvent(new CustomEvent('binder:ready')); }
})();
