/* home-motion.js — the home page's motion and small controls.
   Owns: scroll-in reveals, in-page link landing, the phone menu's header height, the phone filter
   toggle, card ornaments and varnish, card cover proportions, the Background section (parallax,
   timeline, map, pins), the main-menu ink bar and the hero counters.
   Needs: the home page markup in index.html and the project cards app.js draws.
   Promises: progressive enhancement only; the site works without it (reduced motion turns the
   motion off). Undo: remove the tag. */
(() => {
  'use strict';
  const root = document.documentElement;
  const reduceMotion = window.__PORTFOLIO_STATIC__ === true;
  const {ui} = window.PortfolioSite;

  /* ---------- Header height for the phone menu sheet ---------------------- */
  const header = document.querySelector('.site-header');
  const setHeader = () => header && root.style.setProperty('--header-h', `${Math.round(header.getBoundingClientRect().height)}px`);
  setHeader(); window.addEventListener('resize', setHeader, {passive: true});
  if (header && 'ResizeObserver' in window) new ResizeObserver(setHeader).observe(header);

  /* ---------- Phone filters: a single "Filter: …" control ------------------ */
  const tools = document.querySelector('.work-tools');
  const filters = document.querySelector('#category-filters');
  if (tools && filters) {
    const toggle = document.createElement('button');
    toggle.type = 'button'; toggle.className = 'filter-toggle';
    toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-controls', 'category-filters');
    tools.prepend(toggle); tools.classList.add('has-toggle');
    const label = () => {
      const active = filters.querySelector('[aria-pressed="true"]');
      const span = (cls, text) => { const s = document.createElement('span'); s.className = cls; s.textContent = text; return s; };
      toggle.replaceChildren(span('ft-label', ui().filterBy || 'Filter'), span('ft-value', `${active?.textContent.trim() || ''} ${active?.dataset.count || ''}`.trim()), span('ft-caret', '▾'));
      toggle.lastChild.setAttribute('aria-hidden', 'true');
    };
    const setOpen = open => { tools.classList.toggle('is-open', open); toggle.setAttribute('aria-expanded', String(open)); };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    filters.addEventListener('click', event => { if (event.target.closest('button[data-filter]')) { setOpen(false); toggle.focus({preventScroll: true}); } });
    new MutationObserver(label).observe(filters, {subtree: true, attributes: true, attributeFilter: ['aria-pressed', 'data-count'], childList: true, characterData: true});
    new MutationObserver(label).observe(root, {attributes: true, attributeFilter: ['lang']});
    label();
  }

  /* ---------- Band ornaments keep 16 px clear of the work ----
     Each band's riso piece is placed by CSS; here it is measured against the
     images it sits beside and nudged up (then outward) until clear. */
  const clearOrnaments = () => {
    document.querySelectorAll('.project-collection > .project-card').forEach(card => {
      card.style.removeProperty('--orn-dx'); card.style.removeProperty('--orn-dy');
      const s = getComputedStyle(card, '::after');
      if (s.content === 'none' || s.display === 'none' || s.backgroundImage === 'none') return;
      const c = card.getBoundingClientRect();
      const o = {l: c.left + parseFloat(s.left), t: c.top + parseFloat(s.top), w: parseFloat(s.width), h: parseFloat(s.height)};
      if (!(o.w > 0 && o.h > 0) || Number.isNaN(o.l) || Number.isNaN(o.t)) return;
      const imgs = [...card.querySelectorAll('.artifact-arrangement img')].map(i => i.getBoundingClientRect()).filter(r => r.width && r.height);
      if (!imgs.length) return;
      const gap = 16;
      const hits = (dx, dy) => imgs.some(r => o.l + dx < r.right + gap && o.l + dx + o.w > r.left - gap && o.t + dy < r.bottom + gap && o.t + dy + o.h > r.top - gap);
      if (!hits(0, 0)) return;
      const side = o.l + o.w / 2 < c.left + c.width / 2 ? -1 : 1;
      for (let step = 4; step <= o.h * .75; step += 4) if (!hits(0, -step)) { card.style.setProperty('--orn-dy', `${-step}px`); return; }
      for (let step = 4; step <= o.w; step += 4) if (!hits(side * step, -o.h * .4)) { card.style.setProperty('--orn-dx', `${side * step}px`); card.style.setProperty('--orn-dy', `${Math.round(-o.h * .4)}px`); return; }
    });
  };
  let ornTimer = 0;
  const queueOrnaments = () => { clearTimeout(ornTimer); ornTimer = setTimeout(clearOrnaments, 120); };
  window.addEventListener('resize', queueOrnaments, {passive: true});
  window.addEventListener('load', queueOrnaments);
  document.addEventListener('load', e => { if (e.target?.closest?.('.project-collection')) queueOrnaments(); }, true);
  const collection = document.querySelector('.project-collection, #project-grid');
  if (collection) new MutationObserver(queueOrnaments).observe(collection, {childList: true});

  /* ---------- Motion v2: print each element once when it arrives ---------- */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const selector = '.project-card, #work .section-heading, .work-tools, .section-ribbon, .background-intro, .timeline article, .qualifications, .contact-section > div, .contact-links';
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in'); io.unobserve(entry.target);
    }), {threshold: 0, rootMargin: '0px 0px 25% 0px'}); // start a quarter-screen early so nothing is caught blank
    const arm = scope => (scope.matches?.(selector) ? [scope] : [...scope.querySelectorAll(selector)]).forEach(el => {
      if (el.classList.contains('rv')) return;
      el.classList.add('rv');
      io.observe(el);
    });
    root.classList.add('rv-on');
    // Keyboard users never land on an element that is still waiting to print.
    document.addEventListener('focusin', e => e.target.closest?.('.rv:not(.is-in)')?.classList.add('is-in'));
    // Printing (and "save as PDF") shows everything.
    window.addEventListener('beforeprint', () => document.querySelectorAll('.rv:not(.is-in)').forEach(el => el.classList.add('is-in')));
    arm(document);
    const grid2 = document.querySelector('#project-grid');
    if (grid2) new MutationObserver(records => records.forEach(r => r.addedNodes.forEach(n => n.nodeType === 1 && arm(n)))).observe(grid2, {childList: true});
    // Safety: anything still waiting after 4 s (e.g. a print-preview) is shown.
    window.setTimeout(() => document.querySelectorAll('.rv:not(.is-in)').forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-in'); }), 4000);
    window.addEventListener('beforeprint', () => document.querySelectorAll('.rv').forEach(el => el.classList.add('is-in')));
  }

  /* ---------- In-page links land where they say ------------------------
     Lazy images load during a smooth scroll and push the target down, so
     the jump falls short. After the scroll settles, correct it once. */
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href^="#"]');
    const hash = link?.getAttribute('href');
    if (!hash || hash === '#' || hash.startsWith('#project/')) return;
    const target = document.querySelector(hash);
    if (!target) return;
    let settled = 0;
    const land = () => {
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const off = target.getBoundingClientRect().top - pad;
      if (hash === '#home' ? window.scrollY > 2 : Math.abs(off) > 4) {
        if (hash === '#home') window.scrollTo({top: 0, behavior: 'instant'});
        else window.scrollTo({top: window.scrollY + off, behavior: 'instant'});
      }
    };
    const onEnd = () => { if (settled++) return; window.removeEventListener('scrollend', onEnd); land(); window.setTimeout(land, 250); };
    window.addEventListener('scrollend', onEnd);
    window.setTimeout(onEnd, 1600);
  });

  /* ---------- Spot varnish follows the pointer across covers (desktop) ---- */
  if (window.matchMedia?.('(hover: hover) and (pointer: fine)').matches && !reduceMotion) {
    document.addEventListener('pointermove', event => {
      const frame = event.target.closest?.('.project-card .artifact-main-frame, #project-dialog .gallery-stage, .hero-art');
      if (!frame) return;
      const r = frame.getBoundingClientRect();
      const t = (event.clientX - r.left) / r.width;              // 0 at left, 1 at right
      frame.style.setProperty('--gx', `${130 - t * 160}%`);      // light travels with the pointer
    }, {passive: true});
  }
})();

/* Card covers keep their own proportions before they load (CSS sets the height). */
(() => {
  const grid = document.querySelector('.project-collection');
  if (!grid) return;
  const fit = () => grid.querySelectorAll('.artifact-main-frame img[width][height]').forEach(img => {
    const w = +img.getAttribute('width'), h = +img.getAttribute('height');
    img.style.setProperty('--ar', `${w} / ${h}`); img.closest('.artifact-main-frame')?.style.setProperty('--arn', String(w / h));
  });
  fit(); new MutationObserver(fit).observe(grid, {childList: true});
})();

/* ---------- Background: parallax and the timeline line ------------------
   Position-driven (not a timed animation), so nothing can stop half-done;
   reduced motion turns it off and draws the line in full. */
(() => {
  const section = document.getElementById('background');
  if (!section || !window.matchMedia) return;
  const timeline = section.querySelector('.timeline');
  const still = {matches: window.__PORTFOLIO_STATIC__ === true};
  const {DESKTOP_MIN_WIDTH} = window.PortfolioSite;
  const items = [...section.querySelectorAll('[data-par]')];
  let frame = 0;
  const update = () => {
    frame = 0;
    const vh = innerHeight;
    if (timeline) {
      const r = timeline.getBoundingClientRect();
      const p = still.matches ? 1 : Math.max(0, Math.min(1, (vh * .6 - r.top) / r.height));
      timeline.style.setProperty('--tl-p', p.toFixed(3));
    }
    if (still.matches) { items.forEach(el => { el.style.translate = ''; }); return; }
    const narrow = innerWidth < DESKTOP_MIN_WIDTH;
    items.forEach(el => {
      if (narrow && el.classList.contains('tl-year')) { el.style.translate = ''; return; }
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const offset = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.par || 0);
      el.style.translate = `0 ${offset.toFixed(1)}px`;
    });
  };
  const ask = () => { if (!frame) frame = requestAnimationFrame(update); };
  addEventListener('scroll', ask, {passive: true}); addEventListener('resize', ask);
  still.addEventListener?.('change', ask);
  update();
})();

/* ---------- Motion: menu ink bar (hero figures: see Whimsy) --------------------- */
(() => {
  'use strict';
  if (!window.matchMedia) return;

  /* One ink bar under the main navigation: it slides to the link you point
     at and rests under the section you are reading (desktop). */
  const nav = document.querySelector('.site-header nav');
  const hover = window.matchMedia(`(hover: hover) and (pointer: fine) and ${window.PortfolioSite.DESKTOP_QUERY}`);
  if (nav && hover.matches) {
    const links = [...nav.querySelectorAll('a:not(.nav-contact)')];
    if (links.length) {
      const bar = document.createElement('span'); bar.className = 'ed-navbar'; bar.setAttribute('aria-hidden', 'true');
      nav.append(bar); nav.classList.add('has-bar');
      let resting = null;
      const place = a => {
        if (!a) { bar.style.opacity = '0'; return; }
        const n = nav.getBoundingClientRect(), r = a.getBoundingClientRect();
        bar.style.opacity = '1'; bar.style.translate = `${r.left - n.left}px 0`; bar.style.width = `${r.width}px`;
      };
      links.forEach(a => { a.addEventListener('pointerenter', () => place(a)); a.addEventListener('focus', () => place(a)); });
      nav.addEventListener('pointerleave', () => place(resting));
      nav.addEventListener('focusout', () => setTimeout(() => { if (!nav.contains(document.activeElement)) place(resting); }));
      if ('IntersectionObserver' in window) {
        const map = new Map(links.filter(a => /^#[\w-]+$/.test(a.getAttribute('href') || '')).map(a => [document.querySelector(a.getAttribute('href')), a]).filter(([t]) => t));
        const seen = new Map();
        const io = new IntersectionObserver(entries => {
          entries.forEach(e => seen.set(e.target, e.isIntersecting ? e.intersectionRatio : 0));
          let best = null, ratio = 0;
          map.forEach((a, t) => { const v = seen.get(t) || 0; if (v > ratio) { ratio = v; best = a; } });
          links.forEach(a => a === best ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'));
          resting = best;
          if (!nav.matches(':hover') && !nav.contains(document.activeElement)) place(resting);
        }, {rootMargin: '-35% 0px -55% 0px', threshold: [0, .01, .5, 1]});
        map.forEach((a, t) => io.observe(t));
      }
      window.addEventListener('resize', () => place(resting));
      document.fonts?.ready.then(() => place(resting));
    }
  }

  // 250+ / 30+: the odometer in the Whimsy block rolls them (replaced the plain count-up, 6 Dec 2026).
})();

/* ---------- Background: winding line + map pins --
   Gives each job a data-job (matches the map pins' colours), draws a wavy
   line through the timeline (desktop shows it left to right, oldest first;
   it draws in as you scroll via --tl-p), and lights a job's pins while its
   card is hovered or focused. Undo: delete this block. */
(() => {
  const section = document.getElementById('background');
  const timeline = section?.querySelector('.timeline');
  if (!timeline || !document.createElementNS) return;
  const jobs = ['compass', 'gige', 'teacher'];
  const cards = [...timeline.querySelectorAll(':scope > article')];
  cards.forEach((card, i) => { if (jobs[i] && card.dataset.job !== jobs[i]) card.dataset.job = jobs[i]; });
  if (!timeline.querySelector('.tl-wave')) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'tl-wave'); svg.setAttribute('viewBox', '0 0 300 40'); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true');
    // Crosses the middle at x = 50, 150, 250: the centre of each column, where the badges sit.
    const d = 'M0 20C12 -2 38 -2 50 20S88 42 100 20S138 -2 150 20S188 42 200 20S238 -2 250 20S288 42 300 20';
    for (const cls of ['tl-wave-base', 'tl-wave-ink']) {
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('class', cls); path.setAttribute('d', d); path.setAttribute('pathLength', '1'); path.setAttribute('vector-effect', 'non-scaling-stroke');
      svg.appendChild(path);
    }
    timeline.prepend(svg);
  }
  const map = section.querySelector('.work-map');
  if (!map) return;
  const light = job => { if (map.dataset.lit !== (job || '')) map.dataset.lit = job || ''; };
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => light(card.dataset.job));
    card.addEventListener('mouseleave', () => light(''));
    card.addEventListener('focusin', () => light(card.dataset.job));
    card.addEventListener('focusout', () => light(''));
  });
  // On phones the cards are a swipe row; the card in view lights its pins.
  const phone = window.matchMedia?.(window.PortfolioSite.PHONE_QUERY);
  if (phone && 'IntersectionObserver' in window && timeline) {
    const swipe = new IntersectionObserver(entries => {
      if (!phone.matches) return;
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        light(e.target.dataset.job);
        dots.forEach((d, i) => d.classList.toggle('is-on', cards[i] === e.target));
        cards.forEach(c => c.classList.toggle('is-snapped', c === e.target));
      });
    }, {root: timeline, threshold: .6});
    // Position dots under the row (decorative: the swipe itself is the control). Mobile audit A7/D25, 6 Dec 2026.
    const row = document.createElement('div');
    row.className = 'tl-dots'; row.setAttribute('aria-hidden', 'true');
    const dots = cards.map((_, i) => { const d = document.createElement('span'); if (!i) d.className = 'is-on'; row.append(d); return d; });
    timeline.after(row);
    timeline.classList.add('ph-snap');
    cards.forEach(card => swipe.observe(card));
  }
})();

/* ---------- Background: motion for the map and the left-to-right timeline --
   Cards rise in as the wavy line reaches them (oldest first); pins drop in
   the order I worked there. Position-driven, so it never stops half-done;
   reduced motion: everything shown at once (CSS). */
(() => {
  const section = document.getElementById('background');
  const timeline = section?.querySelector('.timeline');
  const map = section?.querySelector('.work-map');
  if (!timeline || !window.matchMedia || !window.requestAnimationFrame) return;
  section.classList.add('tl-motion');
  const {DESKTOP_MIN_WIDTH} = window.PortfolioSite;
  const order = ['teacher', 'gige', 'compass'];
  const keys = ['pyeongchang', 'gangneung', 'seongnam', 'seoul'];
  if (map) {
    [...map.querySelectorAll('.map-pin')].forEach(pin => {
      const label = pin.nextElementSibling;
      const i = keys.indexOf(label?.dataset?.key);
      pin.style.setProperty('--i', String(i < 0 ? 4 : i));
    });
    map.querySelector('.map-home')?.style.setProperty('--i', '4');
  }
  let frame = 0;
  const update = () => {
    frame = 0;
    const vh = innerHeight;
    const r = timeline.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (vh * .85 - r.top) / Math.max(1, r.height * .6)));
    if (innerWidth >= DESKTOP_MIN_WIDTH && !(window.__PORTFOLIO_STATIC__ === true)) timeline.style.setProperty('--tl-p', p.toFixed(3));
    timeline.querySelectorAll(':scope > article').forEach(card => {
      const on = p > (order.indexOf(card.dataset.job) * 2 + 1) / 6 - .12;
      if (card.classList.contains('tl-on') !== on && on) card.classList.add('tl-on');
    });
    if (map && !map.classList.contains('map-on') && map.getBoundingClientRect().top < vh * .8) map.classList.add('map-on');
  };
  const ask = () => { if (!frame) frame = requestAnimationFrame(update); };
  addEventListener('scroll', ask, {passive: true}); addEventListener('resize', ask);
  update();
})();

/* ---------- Background: live layer --
   - The wavy line is rebuilt in real pixels (so dashes behave) and a lime
     light travels along it, oldest job to newest, on a loop.
   - Map: radar rings pulse out of each pin; the route keeps flowing.
   - Cards tilt toward the mouse.
   Reduced motion: the CSS turns all of it off. Undo: delete this block. */
(() => {
  const section = document.getElementById('background');
  const timeline = section?.querySelector('.timeline');
  const wave = timeline?.querySelector('.tl-wave');
  if (!wave || !window.matchMedia) return;
  const ns = 'http://www.w3.org/2000/svg';
  ['tl-wave-comet-ink', 'tl-wave-comet'].forEach(cls => {
    if (wave.querySelector('.' + cls)) return;
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('class', cls); path.setAttribute('pathLength', '1');
    wave.appendChild(path);
  });
  const build = () => {
    const w = Math.round(timeline.clientWidth);
    if (!w) return;
    const cards = [...timeline.querySelectorAll(':scope > article')];
    const centres = cards.map(c => c.offsetLeft + c.offsetWidth / 2).sort((a, b) => a - b);
    const xs = [0, ...centres, w], h = 48, mid = 24, amp = 20;
    let d = `M0 ${mid}`;
    for (let i = 1; i < xs.length; i++) {
      const a = xs[i - 1], b = xs[i], dx = b - a, y = mid + (i % 2 ? -amp : amp) * 1.3;
      d += `C${(a + dx * .25).toFixed(1)} ${y} ${(b - dx * .25).toFixed(1)} ${y} ${b} ${mid}`;
    }
    wave.setAttribute('viewBox', `0 0 ${w} ${h}`); wave.setAttribute('preserveAspectRatio', 'none');
    wave.querySelectorAll('path').forEach(p => { p.setAttribute('d', d); p.removeAttribute('vector-effect'); });
  };
  build();
  addEventListener('resize', () => requestAnimationFrame(build));
  if (document.fonts?.ready) document.fonts.ready.then(build);

  const map = section.querySelector('.work-map svg');
  if (map && !map.querySelector('.map-ring')) {
    const pins = [...map.querySelectorAll('.map-pin')];
    pins.forEach((pin, i) => {
      const m = /translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(pin.getAttribute('transform') || '');
      if (!m) return;
      for (let k = 0; k < 2; k++) {
        const ring = document.createElementNS(ns, 'circle');
        ring.setAttribute('class', 'map-ring'); ring.setAttribute('cx', m[1]); ring.setAttribute('cy', m[2]); ring.setAttribute('r', '10');
        ring.dataset.job = pin.dataset.job;
        ring.style.setProperty('--d', `${(i * .45 + k * 1.2).toFixed(2)}s`);
        pin.parentNode.insertBefore(ring, map.querySelector('.map-route').nextSibling);
      }
    });
  }

  // Suwon label on two lines, "(home!)" / "(우리 집!)" under the name, so it
  // does not run into Seongnam. The i18n layer rewrites the
  // text on every language switch, so split again whenever it is plain text.
  const home = map && map.querySelector('.map-label--home');
  if (home) {
    const split = () => {
      const node = home.firstChild;
      if (!node || node.nodeType !== 3) return;
      const m = /^(.*?)\s*(\(.*\))$/.exec(node.textContent);
      if (!m) return;
      const first = document.createElementNS(ns, 'tspan'), second = document.createElementNS(ns, 'tspan');
      first.setAttribute('x', home.getAttribute('x')); first.textContent = m[1];
      second.setAttribute('x', home.getAttribute('x')); second.setAttribute('dy', '1.05em'); second.textContent = m[2];
      home.replaceChildren(first, second);
    };
    split();
    new MutationObserver(split).observe(home, {childList: true});
  }

  // Career track: the dashed route is revealed along
  // its own path, oldest job first, when the map scrolls into view. A solid
  // twin of the path drives an SVG mask over the dashes.
  const route = map && map.querySelector('.map-route');
  if (route && !map.querySelector('#map-route-mask')) {
    const defs = document.createElementNS(ns, 'defs'), mask = document.createElementNS(ns, 'mask'), twin = document.createElementNS(ns, 'path');
    mask.setAttribute('id', 'map-route-mask'); mask.setAttribute('maskUnits', 'userSpaceOnUse');
    ['x', 'y'].forEach(k => mask.setAttribute(k, '-1000')); ['width', 'height'].forEach(k => mask.setAttribute(k, '3000'));
    twin.setAttribute('class', 'map-route-reveal'); twin.setAttribute('d', route.getAttribute('d')); twin.setAttribute('pathLength', '1');
    mask.appendChild(twin); defs.appendChild(mask); map.insertBefore(defs, route);
    route.setAttribute('mask', 'url(#map-route-mask)');
  }

  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const still = {matches: window.__PORTFOLIO_STATIC__ === true};
  const {DESKTOP_MIN_WIDTH} = window.PortfolioSite;
  timeline.querySelectorAll(':scope > article').forEach(card => {
    card.addEventListener('pointermove', e => {
      if (!fine.matches || still.matches || innerWidth < DESKTOP_MIN_WIDTH) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.setProperty('--tx', (x * 8).toFixed(2) + 'deg'); card.style.setProperty('--ty', (-y * 8).toFixed(2) + 'deg');
    });
    card.addEventListener('pointerleave', () => { card.style.removeProperty('--tx'); card.style.removeProperty('--ty'); });
  });
})();

/* ---------- Magnetic buttons (7 Dec 2026, owner: more fun) ----------------------------------------------------
   On a mouse, the big buttons lean toward the pointer (a few pixels) and spring back with a little overshoot when
   it leaves. Uses the Web Animations API, so it does not fight the buttons' own CSS transitions. Touch: nothing. */
(() => {
  'use strict';
  const {DESKTOP_QUERY} = window.PortfolioSite;
  const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (!pointer.matches || !window.matchMedia(DESKTOP_QUERY).matches || window.__PORTFOLIO_STATIC__ === true) return;
  const targets = '.hero-actions > a, .project-card .project-action, .site-header .nav-contact, .contact-actions > .button, #project-dialog .dialog-contact';
  const PULL_X = 7, PULL_Y = 5;                       // how far a button leans, in px
  let current = null;
  const lean = (el, event) => {
    const r = el.getBoundingClientRect();
    const x = ((event.clientX - r.left) / r.width - .5) * 2, y = ((event.clientY - r.top) / r.height - .5) * 2;
    el.style.transform = 'translate(' + (x * PULL_X).toFixed(1) + 'px,' + (y * PULL_Y).toFixed(1) + 'px)';
  };
  const release = el => {
    const from = el.style.transform || 'none';
    el.style.transform = '';
    el.animate([{transform: from}, {transform: 'none'}], {duration: 560, easing: 'cubic-bezier(.34, 1.7, .5, 1)'});
  };
  document.addEventListener('pointermove', event => {
    const el = event.target.closest?.(targets);
    if (current && current !== el) { release(current); current = null; }
    if (el) { current = el; lean(el, event); }
  }, {passive: true});
  document.addEventListener('pointerleave', () => { if (current) { release(current); current = null; } });
})();

/* ---------- Phone tactility (mobile audit, 6 Dec 2026; CSS in phone.css) ----------
   Owns: the card heights for the sticky pile, the ink roller under the header, the stamped badges,
   the hero-name jiggle and a tiny vibration on primary taps (Android). Does nothing when QA freezes the page. */
(() => {
  if (window.__PORTFOLIO_STATIC__ === true || !window.matchMedia) return;
  const phone = window.matchMedia(window.PortfolioSite?.PHONE_QUERY || '(max-width: 760px)');
  // Sticky pile: each card needs its own height so a tall card stops when its foot reaches the screen bottom.
  const grid = document.querySelector('#project-grid');
  if (grid && 'ResizeObserver' in window) {
    const ro = new ResizeObserver(entries => entries.forEach(e => {
      const h = Math.round(e.borderBoxSize?.[0]?.blockSize || e.target.offsetHeight);
      if (e.target.style.getPropertyValue('--card-h') !== `${h}px`) e.target.style.setProperty('--card-h', `${h}px`);
    }));
    const watch = () => grid.querySelectorAll(':scope > .project-card').forEach(card => ro.observe(card));
    watch();
    new MutationObserver(watch).observe(grid, {childList: true});
  }
  // Ink roller under the header.
  const header = document.querySelector('.site-header');
  if (header && !header.querySelector('.ph-roller')) {
    const roller = document.createElement('span');
    roller.className = 'ph-roller'; roller.setAttribute('aria-hidden', 'true');
    header.append(roller);
  }
  // Stamped badges: moved to the Whimsy block (every width).
  // Hero name jiggle on tap.
  const name = document.querySelector('#home .hero-name');
  name?.addEventListener('click', () => { name.classList.remove('ph-jiggle'); void name.offsetWidth; name.classList.add('ph-jiggle'); });
  name?.addEventListener('animationend', e => { if (e.animationName === 'ph-jiggle') name.classList.remove('ph-jiggle'); });
  // A tiny vibration on primary taps (Android Chrome; ignored elsewhere).
  const coarse = window.matchMedia('(pointer: coarse)');
  document.addEventListener('pointerdown', e => {
    if (!coarse.matches || !phone.matches || typeof navigator.vibrate !== 'function') return;
    if (e.target.closest?.('.project-action, .hero-actions > a, .ed-file-toggle, .gallery-tabs button, .contact-actions > .button, .email-link')) navigator.vibrate(8);
  }, {passive: true});
})();

// Giant words (vogue.css): on phones each section heading is sized so its longest word fills the column.
// Runs in QA's static mode too (it is layout, not motion). Inline !important beats the per-section sizes in press.css.
(() => {
  if (!window.matchMedia) return;
  const phone = window.matchMedia(window.PortfolioSite?.PHONE_QUERY || '(max-width: 760px)');
  const heads = () => document.querySelectorAll('#work .section-heading h2, #background .background-heading h2, #contact h2');
  const fit = () => heads().forEach(h => {
    if (!phone.matches) { if (h.style.fontSize) { h.style.removeProperty('font-size'); h.style.removeProperty('max-width'); } return; }
    h.style.setProperty('max-width', 'none', 'important'); // some sheets cap headings in em, which shrinks the line with the font
    const box = getComputedStyle(h.parentElement);
    const room = h.parentElement.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight);
    h.style.setProperty('font-size', '100px', 'important');
    let word;
    if (document.documentElement.lang === 'ko') {
      // Korean headings are short phrases: measure the whole phrase on one line.
      h.style.setProperty('white-space', 'nowrap', 'important');
      const range = document.createRange(); range.selectNodeContents(h);
      word = range.getBoundingClientRect().width;
      h.style.removeProperty('white-space');
    } else {
      // English: min-content is the longest word, which then fills the line.
      h.style.setProperty('width', 'min-content', 'important');
      word = h.getBoundingClientRect().width;
      h.style.removeProperty('width');
    }
    if (!room || !word) return;
    h.style.setProperty('font-size', `${Math.min(140, Math.floor(100 * room / word))}px`, 'important');
  });
  let queued = 0;
  const later = () => { cancelAnimationFrame(queued); queued = requestAnimationFrame(fit); };
  fit();
  document.fonts?.ready?.then(later);
  document.fonts?.addEventListener?.('loadingdone', later);
  addEventListener('resize', later, {passive: true});
  new MutationObserver(later).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']});
})();

/* ---------- Whimsy (owner, 6 Dec 2026: "apply it all"; CSS in motion.css) ----------
   Owns: stamped badges (every width), foil glints, squishy logos, the flashcard language switch, the bouncing
   name, the scroll lean, the paper plane and pin hops, the odometer figures. Does nothing when QA freezes the page. */
(() => {
  if (window.__PORTFOLIO_STATIC__ === true || !window.matchMedia) return;
  const ns = 'http://www.w3.org/2000/svg';
  const replay = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  document.addEventListener('animationend', e => { const c = {'mo-squish': 'mo-squish', 'mo-flip': 'mo-flip', 'mo-hop': 'mo-hop', 'mo-glint': 'mo-tapped'}[e.animationName]; if (c) (e.animationName === 'mo-glint' ? e.target.parentElement : e.target.closest('.' + c) || e.target)?.classList.remove(c); });

  // 2 Stamped badges: NEW! and IN PROGRESS thump down when they arrive.
  if ('IntersectionObserver' in window) {
    const badges = [...document.querySelectorAll('.timeline-now, .degree-badge')];
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-stamped'); io.unobserve(e.target); } }), {threshold: .9});
    badges.forEach(b => { b.classList.add('mo-stamp'); io.observe(b); });
    setTimeout(() => badges.forEach(b => b.classList.add('is-stamped')), 6000); // never leave one hidden
  }

  // 5 Foil glint: one light band per lime thing; plays on hover, or once on tap.
  document.querySelectorAll('.button.primary, .header-contact, .project-card .project-action, #background .timeline-now').forEach(el => {
    if (el.querySelector(':scope > .mo-glint')) return;
    const g = document.createElement('span'); g.className = 'mo-glint'; g.setAttribute('aria-hidden', 'true');
    el.classList.add('mo-shine'); el.append(g);
    el.addEventListener('pointerdown', () => replay(el, 'mo-tapped'));
  });

  // 7 Squishy logos: on tap, and when the pointer leaves a tile (the logo comes back with a squash).
  document.querySelectorAll('.tools-grid > li').forEach(tile => {
    const mark = tile.querySelector('.tool-mark'); if (!mark) return;
    tile.addEventListener('pointerleave', () => replay(mark, 'mo-squish'));
    tile.addEventListener('click', () => replay(mark, 'mo-squish'));
  });

  // 8 Flashcard language switch.
  document.addEventListener('click', e => { const t = e.target.closest?.('.language-toggle'); if (t) replay(t, 'mo-flip'); });

  // 9 Bouncing name: letters drop in one by one (the h1 keeps its words for screen readers).
  const name = document.querySelector('#home .hero-name');
  if (name && !name.querySelector('.mo-letter')) {
    const text = name.textContent;
    name.setAttribute('aria-label', text);
    name.replaceChildren(...[...text].map((ch, i) => {
      const s = document.createElement('span'); s.className = 'mo-letter' + (ch === ' ' ? ' mo-space' : ''); s.textContent = ch === ' ' ? '\u00a0' : ch;
      s.setAttribute('aria-hidden', 'true'); s.style.setProperty('--i', i); return s;
    }));
    new MutationObserver(() => { if (!name.querySelector('.mo-letter')) name.setAttribute('aria-label', name.textContent); }).observe(name, {childList: true});
  }

  // 10 Lean with scroll speed: a spring pulls the headings back upright.
  let lean = 0, vel = 0, lastY = scrollY, lastT = performance.now(), running = false;
  const root = document.documentElement;
  const step = () => {
    vel *= .82; lean += (vel - lean) * .18;
    if (Math.abs(lean) < .02 && Math.abs(vel) < .02) { root.style.removeProperty('--mo-lean'); running = false; return; }
    root.style.setProperty('--mo-lean', `${lean.toFixed(2)}deg`); requestAnimationFrame(step);
  };
  addEventListener('scroll', () => {
    const now = performance.now(), dy = scrollY - lastY, dt = Math.max(16, now - lastT);
    lastY = scrollY; lastT = now;
    vel = Math.max(-3, Math.min(3, -dy / dt * 3));
    if (!running) { running = true; requestAnimationFrame(step); }
  }, {passive: true});

  // 12 Paper plane along the map route (while the map is on screen), and pin hops.
  const map = document.querySelector('#background .work-map svg');
  const route = map?.querySelector('.map-route');
  if (route && 'IntersectionObserver' in window) {
    const plane = document.createElementNS(ns, 'path');
    plane.setAttribute('class', 'mo-plane'); plane.setAttribute('aria-hidden', 'true');
    plane.setAttribute('d', 'M-14 -8L16 0L-14 8L-8 0Z'); map.append(plane);
    const len = route.getTotalLength(); let t0 = 0, on = false;
    const FLY = 5200, REST = 1800;
    const fly = now => {
      if (!on) return;
      const k = ((now - t0) % (FLY + REST)) / FLY;
      if (k > 1) { plane.style.opacity = '0'; requestAnimationFrame(fly); return; }
      const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      const p = route.getPointAtLength(e * len), q = route.getPointAtLength(Math.min(len, e * len + 1));
      plane.style.opacity = String(Math.min(1, k * 8, (1 - k) * 8));
      plane.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${(Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI).toFixed(1)})`);
      requestAnimationFrame(fly);
    };
    new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) { t0 = performance.now(); requestAnimationFrame(fly); } }).observe(map);
  }
  const hop = job => map?.querySelectorAll(`.map-pin[data-job="${job}"]`).forEach(pin => replay(pin, 'mo-hop'));
  document.querySelectorAll('#background .timeline > article').forEach(card => {
    card.addEventListener('pointerenter', () => hop(card.dataset.job));
    card.addEventListener('click', () => hop(card.dataset.job));
  });

  // 13 Odometer figures: each digit rolls up to its value (replaces the plain count-up's text).
  document.querySelectorAll('.hero-proof strong').forEach(strong => {
    const final = strong.textContent; if (!/\d/.test(final) || strong.querySelector('.mo-odo')) return;
    strong.setAttribute('aria-label', final); strong.dataset.counted = '1';
    const parts = [...final].map((ch, i) => {
      if (!/\d/.test(ch)) { const s = document.createElement('i'); s.textContent = ch; s.setAttribute('aria-hidden', 'true'); return s; }
      const col = document.createElement('i'); col.className = 'mo-odo'; col.setAttribute('aria-hidden', 'true');
      const strip = document.createElement('i'); strip.style.setProperty('--d', `${i * 140}ms`);
      for (let d = 0; d <= 9; d++) { const n = document.createElement('i'); n.textContent = d; strip.append(n); }
      col.append(strip); col.dataset.digit = ch; return col;
    });
    strong.replaceChildren(...parts);
    // Roll, then put the plain figure back (copy, screen readers and the page tests read "250+").
    const go = () => {
      strong.querySelectorAll('.mo-odo').forEach(c => { c.firstChild.style.translate = `0 -${c.dataset.digit}em`; });
      setTimeout(() => { strong.textContent = final; strong.removeAttribute('aria-label'); strong.classList.add('ed-counted'); }, 1400 + final.length * 140 + 100);
    };
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); setTimeout(go, 400); } }, {threshold: .6}).observe(strong);
  });
})();
