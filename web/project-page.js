/* project-page.js — what makes a project page more than app.js's markup.
   Owns: the page's band colour and number, the run-in stamp on return, the "All pages" sheet, the
   loupe, the four-card file cabinet, the running foot, Previous / Next sheets, the full-screen
   view, gallery sizing and shadow, the tab title, focus on the title, thumbnail arrow keys, the
   "02 / 05" position, the progress line, download sizes, and the "project isn't here" note.
   Needs: app.js has drawn #project-detail (this file decorates what app.js draws).
   Promises: progressive enhancement only; the site works without it. Undo: remove the tag. */
(() => {
  'use strict';
  const root = document.documentElement;
  const reduceMotion = window.__PORTFOLIO_STATIC__ === true;
  const {DESKTOP_MIN_WIDTH, openProjectId, ui} = window.PortfolioSite;
  const {PORTRAIT_RATIO} = window.PortfolioRules;
  // Gallery sizing.
  const STAGE_MIN_HEIGHT_PX = 240, STAGE_MAX_HEIGHT_PX = 760, STAGE_BOTTOM_GAP_PX = 16;
  const STAGE_DOCK_PX = 72, STAGE_DOCK_PHONE_PX = 64, STAGE_PHONE_EXTRA_GAP_PX = 12;   // height of the folder-tab dock, desktop and phone (keep in step with stage.css)

  /* ---------- Project pages: carry the band's colour, number and riso piece */
  const dialog = document.querySelector('#project-dialog');
  const detail = document.querySelector('#project-detail');
  const grid = document.querySelector('#project-grid');
  let currentId = null, goContact = false;
  const cardFor = id => id ? document.getElementById('explore-' + id) : null;
  function decorate() {
    if (!dialog?.open) return;
    currentId = openProjectId() || currentId;
    const card = cardFor(currentId);
    const head = detail?.querySelector('.detail-head');
    if (!card || !head) return;
    // The page band takes the card's own colour (data-tone), so the page is visibly the card you opened.
    dialog.dataset.band = ({lime: '2', ink: '3', cream: '1'})[card.dataset.tone] || '1';
    dialog.style.setProperty('--orn', getComputedStyle(card).getPropertyValue('--orn'));
    if (!head.querySelector('.detail-number')) {
      const number = document.createElement('span');
      number.className = 'detail-number'; number.setAttribute('aria-hidden', 'true');
      number.textContent = card.querySelector('.project-index')?.textContent || '';
      head.prepend(number);
    }
  }
  if (dialog && detail && grid) {
    new MutationObserver(decorate).observe(detail, {childList: true});
    new MutationObserver(() => { if (dialog.open) decorate(); }).observe(dialog, {attributes: true, attributeFilter: ['open']});
    // Direct links open the page before the bands exist: decorate again once they do.
    new MutationObserver(() => { if (dialog.open) decorate(); }).observe(grid, {childList: true});
    window.addEventListener('load', () => { if (dialog.open) decorate(); });

    /* Contact from a project page: close the page, then land on Contact. */
    dialog.querySelector('.dialog-contact')?.addEventListener('click', event => {
      event.preventDefault();
      goContact = true;
      document.querySelector('#close-dialog')?.click();
    });

    /* Back on the main page: re-print the band you came from. */
    dialog.addEventListener('close', () => {
      const id = currentId; currentId = null;
      if (goContact) {
        goContact = false;
        window.setTimeout(() => {
          document.querySelector('#contact')?.scrollIntoView({behavior: 'instant', block: 'start'});
          document.querySelector('#contact-email')?.focus({preventScroll: true});
        }, reduceMotion ? 0 : 640);
        return;
      }
      if (reduceMotion) return;
      window.setTimeout(() => {
        const card = cardFor(id);
        if (!card) return;
        card.querySelectorAll('.return-stamp, .return-sweep').forEach(el => el.remove());
        const numeral = card.querySelector('.project-index');
        const box = card.getBoundingClientRect(), n = numeral?.getBoundingClientRect();
        const stamp = document.createElement('span'), sweep = document.createElement('span');
        stamp.className = 'return-stamp'; sweep.className = 'return-sweep';
        stamp.setAttribute('aria-hidden', 'true'); sweep.setAttribute('aria-hidden', 'true');
        if (n) {
          stamp.style.left = `${n.left - box.left}px`; stamp.style.top = `${n.top - box.top}px`;
          sweep.style.top = `${n.top - box.top + n.height * .62}px`;
        }
        card.append(sweep, stamp);
        card.classList.remove('is-returning'); void card.offsetWidth; card.classList.add('is-returning');
        window.setTimeout(() => { card.classList.remove('is-returning'); stamp.remove(); sweep.remove(); }, 1700);
      }, 560);
    });
  }

  /* ---------- Gallery: the halftone shadow follows the current print ------- */
  const fitShadow = img => {
    const stage = img?.parentElement;
    if (!stage || !img.isConnected) return;
    // Layout box (offset*), not getBoundingClientRect: pages turn with a 3D
    // transform, and measuring mid-turn put the gutter shadow in the wrong
    // place for half a second.
    const pages = [...stage.querySelectorAll('img, .gallery-end:not([hidden])')].filter(i => !i.classList.contains('is-blank') && getComputedStyle(i).visibility !== 'hidden' && i.offsetWidth).map(i => ({left: i.offsetLeft, top: i.offsetTop, right: i.offsetLeft + i.offsetWidth, bottom: i.offsetTop + i.offsetHeight}));
    if (!pages.length) return;
    const a = {left: Math.min(...pages.map(r => r.left)), top: Math.min(...pages.map(r => r.top)), width: Math.max(...pages.map(r => r.right)) - Math.min(...pages.map(r => r.left)), height: Math.max(...pages.map(r => r.bottom)) - Math.min(...pages.map(r => r.top))};
    const b = {left: 0, top: 0};
    stage.style.setProperty('--sx', `${a.left - b.left}px`); stage.style.setProperty('--sy', `${a.top - b.top}px`);
    stage.style.setProperty('--sw', `${a.width}px`); stage.style.setProperty('--sh', `${a.height}px`);
  };
  const sizeWatch = 'ResizeObserver' in window ? new ResizeObserver(entries => entries.forEach(e => fitShadow(e.target))) : null;
  document.addEventListener('load', event => {
    const img = event.target;
    if (img?.id !== 'gallery-image' && img?.id !== 'gallery-image-b') return;
    sizeWatch?.observe(img);
    requestAnimationFrame(() => requestAnimationFrame(() => fitShadow(document.getElementById('gallery-image'))));
  }, true);

  /* ---------- Gallery height fitted to the project's tallest slide -------- */
  const fitStage = () => {
    const stage = document.querySelector('#project-dialog .gallery-stage:not([hidden])');
    const ratios = [...document.querySelectorAll('#project-dialog .gallery-thumbnails img')].map(i =>
      i.naturalWidth ? i.naturalHeight / i.naturalWidth : (+i.getAttribute('height') || 0) / (+i.getAttribute('width') || 1)).filter(r => r > 0);
    if (!stage || !ratios.length) return;
    const tallest = Math.max(...ratios);
    // Desktop: the page fits the screen below its own top edge (as first opened),
    // so a booklet spread is fully visible without scrolling.
    const scroller = stage.closest('dialog') && stage.closest('dialog').scrollHeight > stage.closest('dialog').clientHeight ? stage.closest('dialog') : document.scrollingElement;
    const stageTop = stage.getBoundingClientRect().top + (scroller ? scroller.scrollTop : 0);
    // Everything that sits under the work (controls, gallery switch, thumbnails) shares the first screen with it.
    const isDesktop = window.innerWidth >= DESKTOP_MIN_WIDTH;
    const box = stage.getBoundingClientRect();
    const under = Math.max(0, ...['.gallery-controls', '.gallery-tabs', '.gallery-thumbnails'].map(selector => {
      const r = stage.parentElement?.querySelector(selector)?.getBoundingClientRect();
      return r && r.height && r.top > box.top + 40 ? r.bottom - box.bottom : 0;
    }));
    const dockH = document.querySelector('#project-dialog .ed-cabinet.is-tabbed') ? (isDesktop ? STAGE_DOCK_PX : STAGE_DOCK_PHONE_PX) : 0;
    // A phone held sideways is too short to hold everything: the whole page of work fits above the tabs, controls follow below.
    const sideways = !isDesktop && window.innerWidth > window.innerHeight && window.innerHeight < 520;
    const cap = sideways ? window.innerHeight - stageTop - (document.querySelector('#project-dialog .ed-cabinet.is-tabbed .ed-file-toggle')?.offsetHeight || dockH) - 14
      : Math.max(STAGE_MIN_HEIGHT_PX, window.innerHeight - stageTop - STAGE_BOTTOM_GAP_PX - (isDesktop ? 0 : STAGE_PHONE_EXTRA_GAP_PX) - under - dockH);
    const spread = isDesktop && tallest > PORTRAIT_RATIO;
    const h = Math.min(cap, STAGE_MAX_HEIGHT_PX, stage.getBoundingClientRect().width * tallest / (spread ? 2 : 1));
    if (h > 0) stage.style.setProperty('--stage-h', `${Math.round(h)}px`);
  };
  const galleryHost = document.querySelector('#project-detail');
  if (galleryHost) {
    new MutationObserver(() => requestAnimationFrame(fitStage)).observe(galleryHost, {childList: true, subtree: true});
    new MutationObserver(() => { const go = () => fitShadow(document.getElementById('gallery-image')); requestAnimationFrame(go); clearTimeout(window.__fitT); window.__fitT = setTimeout(go, 650); }).observe(galleryHost, {subtree: true, attributes: true, attributeFilter: ['class', 'src']});
  }
  window.addEventListener('resize', fitStage, {passive: true});
  document.addEventListener('load', e => { if (e.target?.closest?.('#project-dialog .gallery-thumbnails')) fitStage(); }, true);

  /* ---------- Full-screen view: tap or click the page to enlarge and zoom --- */
  const dlg = document.querySelector('#project-dialog');
  if (dlg && window.matchMedia) {
    // Top-level modal <dialog> (not nested in #project-dialog): native top layer, inert background,
    // Escape and focus restoration. Icon-only buttons get aria-labels (localized in sync()).
    const view = document.createElement('dialog');
    view.className = 'zoom-view';
    view.setAttribute('aria-label', 'Full-screen view');
    view.innerHTML = '<div class="zv-bar"><span class="zv-hint"></span><button type="button" class="zv-close" aria-label="Close full-screen view"><span aria-hidden="true">×</span></button></div><div class="zv-scroll"><img alt=""></div><div class="zv-nav"><button type="button" class="zv-prev" aria-label="Previous sample"><span aria-hidden="true">←</span></button><span class="zv-count"></span><button type="button" class="zv-next" aria-label="Next sample"><span aria-hidden="true">→</span></button></div>';
    document.body.append(view);
    const big = view.querySelector('img');
    // Second page: only present while the open gallery shows a two-page spread (desktop booklets).
    const bigRight = document.createElement('img');
    bigRight.alt = '';
    const sync = () => {
      const src = document.getElementById('gallery-image');
      if (!src) return;
      big.src = src.currentSrc || src.src; big.alt = src.alt;
      const right = document.getElementById('gallery-image-b');
      const spread = !!right && !right.classList.contains('is-blank');
      if (spread) { bigRight.src = right.currentSrc || right.src; bigRight.alt = right.alt; big.after(bigRight); } else bigRight.remove();
      view.classList.toggle('is-spread', spread);
      view.querySelector('.zv-count').textContent = ((document.getElementById('slide-count')?.textContent || '').match(/^\s*[\d–]+\s*\/\s*\d+/) || [''])[0];
      view.querySelector('.zv-prev').disabled = !!document.getElementById('previous-slide')?.disabled;
      view.querySelector('.zv-next').disabled = !!document.getElementById('next-slide')?.disabled;
      view.querySelector('.zv-hint').textContent = ((window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches && ui().zoomHintMouse) || ui().zoomHint || '');
      view.setAttribute('aria-label', ui().zoomLabel || 'Full-screen view');
      view.querySelector('.zv-close').setAttribute('aria-label', ui().zoomClose || 'Close full-screen view');
      view.querySelector('.zv-prev').setAttribute('aria-label', ui().previousSample || 'Previous sample');
      view.querySelector('.zv-next').setAttribute('aria-label', ui().nextSample || 'Next sample');
      view.classList.remove('is-zoomed');
    };
    let opener = null;
    const close = () => { if (view.open) view.close(); };
    // Focus returns to the exact trigger inside #project-dialog, which stays open.
    view.addEventListener('close', () => { const back = opener?.isConnected ? opener : document.getElementById('open-image'); if (dlg.open) back?.focus({preventScroll: true}); });
    dlg.addEventListener('click', event => {
      const stage = event.target.closest('#open-image');
      if (!stage || !stage.querySelector('img')?.naturalWidth) return;
      if (event.ctrlKey || event.metaKey || event.shiftKey) return; // keep the browser's own "open in new tab / window"
      if (dlg.querySelector('.ed-cabinet.has-sheet')) return; // a folder sheet is open: this click only puts it away (see "Folder tabs")
      event.preventDefault(); opener = stage; sync(); if (!view.open) view.showModal(); view.querySelector('.zv-close').focus();
    }, true);
    view.querySelector('.zv-close').addEventListener('click', close);
    view.querySelector('.zv-prev').addEventListener('click', () => { document.getElementById('previous-slide')?.click(); requestAnimationFrame(sync); });
    view.querySelector('.zv-next').addEventListener('click', () => { document.getElementById('next-slide')?.click(); requestAnimationFrame(sync); });
    // Width of all pages shown, so a click on either page of a spread zooms to the spot clicked.
    const pagesWidth = () => big.clientWidth + (bigRight.isConnected ? bigRight.clientWidth : 0);
    const toggleZoom = event => {
      const scroller = view.querySelector('.zv-scroll');
      const fx = (event.offsetX + (event.currentTarget === bigRight ? big.clientWidth : 0)) / pagesWidth(), fy = event.offsetY / big.clientHeight;
      view.classList.toggle('is-zoomed');
      requestAnimationFrame(() => { scroller.scrollLeft = fx * pagesWidth() - scroller.clientWidth / 2; scroller.scrollTop = fy * big.clientHeight - scroller.clientHeight / 2; });
    };
    big.addEventListener('click', toggleZoom);
    bigRight.addEventListener('click', toggleZoom);
    dlg.addEventListener('close', close);
  }
})();

(() => {
  'use strict';
  const root = document.documentElement;
  const dialog = document.querySelector('#project-dialog');
  const detail = document.querySelector('#project-detail');
  if (!dialog || !detail || !window.matchMedia) return;
  const {ui, openProjectId} = window.PortfolioSite;
  const wide = window.matchMedia('(min-width: 1100px)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = {matches: window.__PORTFOLIO_STATIC__ === true};
  const LOUPE_ZOOM = 2.6;                 // the magnifier shows the page this many times larger
  const LOUPE_FALLBACK_SIZE_PX = 240;     // used until the magnifier has been measured
  const LOUPE_HOLD_MS = 220;              // press and hold this long to start magnifying
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

  /* ---------- Contact sheet: every page of the gallery at once ---------- */
  // A top-level modal <dialog> (sibling of #project-dialog, not nested in it): the browser stacks it in the
  // top layer, makes everything behind it inert, closes it on Escape and restores focus.
  const sheet = el('dialog', 'ed-sheet');
  sheet.setAttribute('aria-labelledby', 'ed-sheet-title');
  sheet.innerHTML = '<div class="ed-sheet-bar"><h2 class="ed-sheet-title" id="ed-sheet-title">All pages</h2><button type="button" class="ed-sheet-close" aria-label="Close all pages"><span aria-hidden="true">×</span></button></div><ol class="ed-sheet-grid"></ol>';
  document.body.append(sheet);
  let sheetOpener = null;
  const openSheet = opener => {
    const thumbs = [...detail.querySelectorAll('.gallery-thumbnails button')];
    if (!thumbs.length) return;
    sheetOpener = opener;
    const grid = sheet.querySelector('.ed-sheet-grid');
    const portrait = detail.querySelector('#open-image')?.classList.contains('is-spread') || (() => { const i = detail.querySelector('#gallery-image'); return i && i.naturalHeight > i.naturalWidth; })();
    sheet.classList.toggle('is-portrait', !!portrait);
    grid.innerHTML = thumbs.map((b, i) => {
      const img = b.querySelector('img');
      const src = img ? img.getAttribute('src') : '';
      const srcset = img?.getAttribute('srcset') || '';
      const width = Number(img?.getAttribute('width'));
      const height = Number(img?.getAttribute('height'));
      const dimensions = width > 0 && height > 0 ? ` width="${width}" height="${height}"` : '';
      const current = b.getAttribute('aria-pressed') === 'true';
      return `<li style="--i:${i}"><button type="button" data-go="${i}" aria-label="${esc(b.getAttribute('aria-label') || String(i + 1))}"${current ? ' aria-current="page"' : ''}><img src="${esc(src)}"${srcset ? ` srcset="${esc(srcset)}" sizes="(max-width: 760px) 45vw, 260px"` : ''}${dimensions} alt="" loading="lazy" decoding="async"><span class="ed-sheet-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span></button></li>`;
    }).join('');
    const mediaTab = detail.querySelector('#gallery-video') && detail.querySelector('[data-gallery="slides"][aria-pressed="true"]');
    sheet.querySelector('.ed-sheet-title').textContent = (mediaTab ? ui().mediaSheet : ui().sheetTitle) || 'All pages';
    sheet.querySelector('.ed-sheet-close').setAttribute('aria-label', ui().sheetClose || 'Close all pages');
    if (!sheet.open) sheet.showModal();
    (grid.querySelector('[aria-current]') || grid.querySelector('button'))?.focus({preventScroll: true});
    grid.querySelector('[aria-current]')?.scrollIntoView({block: 'center'});
  };
  const closeSheet = () => { if (sheet.open) sheet.close(); };
  // Focus goes back to the exact button that opened the sheet (the project dialog stays open).
  sheet.addEventListener('close', () => { if (dialog.open && sheetOpener?.isConnected) sheetOpener.focus({preventScroll: true}); });
  sheet.addEventListener('click', event => {
    if (event.target.closest('.ed-sheet-close')) return closeSheet();
    const go = event.target.closest('[data-go]');
    if (!go) return;
    detail.querySelectorAll('.gallery-thumbnails button')[+go.dataset.go]?.click();
    closeSheet();
    detail.querySelector('#open-image:not([hidden]), #video-stage:not([hidden]) video')?.focus({preventScroll: true});
  });
  dialog.addEventListener('close', closeSheet);

  /* ---------- Loupe: press and hold the page to magnify (desktop) ------- */
  const loupe = el('div', 'ed-loupe'); loupe.hidden = true; loupe.setAttribute('aria-hidden', 'true');
  dialog.append(loupe);
  let holdTimer = 0, loupeOn = false, loupeImg = null, swallowClick = false;
  const moveLoupe = event => {
    if (!loupeOn) return;
    const target = document.elementFromPoint(event.clientX, event.clientY);
    const img = target?.closest?.('#gallery-image, #gallery-image-b');
    if (img && !img.classList.contains('is-blank')) loupeImg = img;
    if (!loupeImg) return;
    const r = loupeImg.getBoundingClientRect(), zoom = LOUPE_ZOOM, size = loupe.offsetWidth || LOUPE_FALLBACK_SIZE_PX;
    const x = Math.max(0, Math.min(r.width, event.clientX - r.left)), y = Math.max(0, Math.min(r.height, event.clientY - r.top));
    loupe.style.backgroundImage = `url("${(loupeImg.currentSrc || loupeImg.src).replace(/"/g, '%22')}")`;
    loupe.style.backgroundSize = `${r.width * zoom}px ${r.height * zoom}px`;
    loupe.style.backgroundPosition = `${size / 2 - x * zoom}px ${size / 2 - y * zoom}px`;
    loupe.style.translate = `${event.clientX - size / 2}px ${event.clientY - size / 2}px`;
  };
  const stopLoupe = () => { clearTimeout(holdTimer); if (loupeOn) { loupeOn = false; loupe.hidden = true; dialog.classList.remove('is-louping'); } };
  dialog.addEventListener('pointerdown', event => {
    if (!finePointer.matches || event.button !== 0) return;
    const img = event.target.closest?.('#gallery-image, #gallery-image-b');
    if (!img || img.classList.contains('is-blank')) return;
    loupeImg = img;
    holdTimer = setTimeout(() => { loupeOn = true; swallowClick = true; loupe.hidden = false; dialog.classList.add('is-louping'); moveLoupe(event); }, LOUPE_HOLD_MS);
  });
  dialog.addEventListener('pointermove', moveLoupe);
  window.addEventListener('pointerup', () => { stopLoupe(); setTimeout(() => { swallowClick = false; }, 0); });
  window.addEventListener('blur', stopLoupe);
  dialog.addEventListener('dragstart', event => { if (event.target.closest?.('#open-image')) event.preventDefault(); });
  // A hold that showed the loupe must not also open the image full screen or in a new tab. Listening on
  // window (capture) runs this before press.js's full-screen handler on the dialog (TECH-DEBT #19).
  window.addEventListener('click', event => { if (swallowClick && event.target.closest?.('#open-image')) { event.preventDefault(); event.stopImmediatePropagation(); swallowClick = false; } }, true);

  /* ---------- File cabinet: the project's sections as coloured cards ----
     Instead of a long rail, the sections stand
     side by side like files in a cabinet (desktop) or drawers (phones).
     One is open at a time; the rest show their number and title. The
     existing section nodes are moved, not copied, so app.js stays the
     source of truth and a language switch rebuilds everything. */
  let cabinetSeq = 0;
  // Sorts the story sections into four files on every project: My role, Brief, Design choices, Evidence.
  // Sections are moved, not rewritten; merged ones keep their own sub-heading. Returns the files that have content.
  const sortSectionsIntoFiles = story => {
    const L = ui();
    const buckets = [
      {title: '', short: L.tabRole, nodes: []},
      {title: L.caseBrief || 'Project brief', short: L.tabBrief, nodes: []},
      {title: L.designChoices || 'Design choices', short: L.tabDesign, nodes: []},
      {title: L.evidence || 'Evidence', short: L.tabIncludes, nodes: []}
    ];
    const put = (b, node) => { if (node) buckets[b].nodes.push(node); };
    const role = detail.querySelector('.detail-role');
    if (role) { buckets[0].title = (role.querySelector(':scope > h3')?.textContent || '').trim(); put(0, role); }
    const later = {details: null, source: null, callout: null, credit: null, evidence: null};
    [...story.children].forEach(child => {
      if (child.classList.contains('case-study')) {
        const blocks = [...child.querySelectorAll(':scope > .case-block')];
        put(1, blocks[0]); put(1, child.querySelector(':scope > .case-facts'));
        blocks.slice(1).forEach(b => { if (b.classList.contains('case-credit')) later.credit = b; else put(2, b); });
        return;
      }
      if (child.classList.contains('project-brief')) return put(1, child);
      if (child.classList.contains('detail-context')) { later.details = child; return; }
      if (child.classList.contains('evidence-section')) { later.evidence = child; return; }
      if (child.classList.contains('source-note')) { later.source = child; return; }
      if (child.classList.contains('detail-callout')) { later.callout = child; return; }
      if (child.classList.contains('story-section')) return put(2, child);
    });
    put(1, later.details);
    [later.evidence, later.callout, later.credit, later.source].forEach(n => put(3, n));
    const items = buckets.filter(b => b.nodes.length && b.title);
    return items;
  };
  // One card per file: a numbered heading and a body that holds the moved sections.
  const buildFileCards = items => {
    const tones = ['ink', 'cream', 'cream', 'cream']; // colour by rank
    const id = ++cabinetSeq;
    const cab = el('div', 'ed-cabinet');
    cab.setAttribute('role', 'group');
    cab.setAttribute('aria-label', (detail.querySelector('#project-title')?.textContent || '').trim());
    items.forEach((item, i) => {
      const card = el('section', 'ed-file');
      card.dataset.tone = tones[i % 4];
      card.style.setProperty('--i', i);
      // The heading holds a button (a folder tab) that opens the card's sheet over the work (see "Folder tabs" below).
      const head = el('h3', 'ed-file-tab');
      head.id = `ed-file-${id}-${i}`;
      const body = el('div', 'ed-file-body');
      body.id = `ed-body-${id}-${i}`;
      head.innerHTML = `<button type="button" class="ed-file-toggle" aria-controls="${body.id}"><span class="ed-file-num" aria-hidden="true">${i + 1}</span><span class="ed-file-title">${esc(item.title)}</span><span class="ed-file-short" aria-hidden="true">${esc(item.short || item.title)}</span></button>`;
      item.nodes.forEach(n => {
        n.querySelectorAll(':scope > h3, :scope > h4').forEach(h => h.classList.add(h.textContent.trim() === item.title ? 'ed-file-hidden-head' : 'ed-file-subhead'));
        body.append(n);
      });
      card.append(head, body);
      cab.append(card);
    });
    return cab;
  };
  /* ---------- Folder tabs: the files are tabs along the foot of the work (every width) -----
     Closed, only four tab labels show, so the gallery keeps the screen. A tab opens its sheet over the
     lower part of the work (stage.css draws it); the same tab, Escape, a click on the work, or (touch) a
     swipe down on the sheet closes it. */
  const tabCards = cab => [...cab.querySelectorAll(':scope > .ed-file')];
  const openTab = (cab, index, focus) => {
    tabCards(cab).forEach((card, i) => {
      const on = i === index;
      card.classList.toggle('is-active', on);
      card.querySelector('.ed-file-toggle')?.setAttribute('aria-expanded', String(on));
    });
    cab.classList.toggle('has-sheet', index >= 0);
    dialog.classList.toggle('has-sheet', index >= 0);
    if (focus && index >= 0) tabCards(cab)[index].querySelector('.ed-file-toggle')?.focus();
  };
  const activeTab = cab => tabCards(cab).findIndex(card => card.classList.contains('is-active'));
  // One delegated handler for every cabinet: clicks, arrow keys between tabs, Escape.
  detail.addEventListener('click', event => {
    const button = event.target.closest?.('.ed-file-toggle');
    if (!button) return;
    const cab = button.closest('.ed-cabinet'), i = tabCards(cab).indexOf(button.closest('.ed-file'));
    openTab(cab, activeTab(cab) === i ? -1 : i);
  });
  detail.addEventListener('keydown', event => {
    const button = event.target.closest?.('.ed-file-toggle');
    if (!button) return;
    const cab = button.closest('.ed-cabinet'), cards = tabCards(cab);
    const next = window.PortfolioRules.stepTab(cards.indexOf(button.closest('.ed-file')), event.key, cards.length);
    if (next === null) return;
    event.preventDefault();
    cards[next].querySelector('.ed-file-toggle').focus();
  });
  // Escape closes an open sheet first; the page itself closes only when no sheet is open.
  dialog.addEventListener('cancel', event => {
    const cab = detail.querySelector('.ed-cabinet.has-sheet');
    if (!cab) return;
    event.preventDefault(); event.stopImmediatePropagation();   // app.js also closes the page on cancel; not while a sheet is open
    const i = activeTab(cab);
    openTab(cab, -1, true);
    cab.querySelectorAll('.ed-file-toggle')[Math.max(0, i)]?.focus();
  }, true);
  // Clicking the work (not a control) puts the sheet away.
  detail.addEventListener('click', event => {
    const cab = detail.querySelector('.ed-cabinet.has-sheet');
    if (!cab || !event.target.closest('.gallery-stage')) return;
    event.preventDefault(); event.stopPropagation();   // the click only puts the sheet away; it does not also open the full-screen view
    openTab(cab, -1);
  }, true);
  // Touch: a swipe down on the open sheet (when it is scrolled to its top) puts it away.
  let sheetTouchY = null;
  detail.addEventListener('touchstart', event => {
    sheetTouchY = event.touches.length === 1 && event.target.closest?.('.ed-file.is-active .ed-file-body') ? event.touches[0].clientY : null;
  }, {passive: true});
  detail.addEventListener('touchmove', event => {
    if (sheetTouchY === null) return;
    const body = event.target.closest?.('.ed-file-body');
    if (!window.PortfolioRules.sheetDismissed(event.touches[0].clientY - sheetTouchY, body ? body.scrollTop : 0)) return;
    sheetTouchY = null;
    const cab = detail.querySelector('.ed-cabinet.has-sheet');
    if (cab) openTab(cab, -1);
  }, {passive: true});

  // Puts the cabinet at the top of the story and tidies what is left behind.
  const placeCabinet = (story, cab) => {
    story.prepend(cab);
    // Put the files after the cabinet in the page itself, so Tab and
    // screen-reader order match what is on screen (CSS order already shows it there).
    const mats = detail.querySelector('.detail-left > .project-materials');
    if (mats && story.parentElement) story.after(mats);
    [...story.children].forEach(c => { if (c !== cab && !c.children.length && !c.textContent.trim()) c.remove(); });
    story.querySelectorAll(':scope > .case-study').forEach(c => { if (!c.querySelector('.case-facts, .case-block')) c.remove(); });
    cab.querySelectorAll('.ed-file').forEach(card => card.classList.add('is-open'));
    cab.classList.add('is-tabbed');
  };
  const buildCabinet = () => {
    const story = detail.querySelector('.detail-story');
    if (!story || story.querySelector('.ed-cabinet')) return;
    const items = sortSectionsIntoFiles(story);
    if (items.length < 2) return;
    placeCabinet(story, buildFileCards(items));
  };

  /* ---------- Folio: running foot, like the page line of a magazine ------ */
  const folio = el('p', 'ed-folio'); folio.setAttribute('aria-hidden', 'true'); folio.hidden = true;
  dialog.append(folio);
  const buildFolio = () => {
    // The project's own numeral from its band (word order differs between languages in "3 of 7").
    const currentId = openProjectId();
    const num = document.getElementById('explore-' + currentId)?.querySelector('.project-index')?.textContent.trim() || '';
    const title = (detail.querySelector('#project-title')?.textContent || '').trim();
    folio.innerHTML = `<span>Anna Ready · ${esc(ui().portfolio || 'Portfolio')}</span><span>${num ? esc(num) + ' · ' : ''}${esc(title)}</span>`;
    folio.hidden = !wide.matches;
  };

  /* ---------- Gallery decorations: crop marks, spine, "All pages" -------- */
  const decorateGallery = () => {
    const stage = detail.querySelector('#open-image');
    if (stage && !stage.querySelector('.ed-crop')) {
      stage.insertAdjacentHTML('beforeend', '<span class="ed-crop" aria-hidden="true"></span><span class="ed-spine" aria-hidden="true"></span>');
    }
    const controls = detail.querySelector('.gallery-controls');
    const thumbs = detail.querySelectorAll('.gallery-thumbnails button').length;
    if (controls && thumbs > 1 && !controls.querySelector('.ed-sheet-open')) {
      const b = el('button', 'ed-sheet-open');
      b.type = 'button';
      b.innerHTML = `<span class="ed-sheet-icon" aria-hidden="true"></span><span class="ed-sheet-label"></span>`;
      b.addEventListener('click', () => openSheet(b));
      controls.append(b);
    }
    const b = controls?.querySelector('.ed-sheet-open');
    const setText = (node, text) => { if (node && node.textContent !== text) node.textContent = text; };
    const mediaTab = detail.querySelector('#gallery-video') && detail.querySelector('[data-gallery="slides"][aria-pressed="true"]');
    const sheetName = mediaTab ? ui().mediaSheet : ui().sheetOpen;
    if (b) setText(b.querySelector('.ed-sheet-label'), sheetName || 'All pages');
    if (b) b.setAttribute('aria-label', sheetName || 'All pages');
    const gallery = detail.querySelector('.gallery');
    if (gallery && finePointer.matches && !gallery.querySelector('.ed-loupe-hint')) {
      const hint = el('p', 'ed-loupe-hint'); (gallery.querySelector('.gallery-controls') || gallery).append(hint);
    }
    const hint = gallery?.querySelector('.ed-loupe-hint');
    setText(hint, ui().loupeHint || '');
  };

  /* ---------- Next project: the next band's sheet rises at the foot ------ */
  const decorateNext = () => {
    // Previous and Next both show the neighbour's number, name and cover;
    // no wrap-around: Previous is hidden on the first project, Next on the last.
    const all = [...document.querySelectorAll('.project-collection > .project-card')];
    const currentId = openProjectId();
    let cards = all.filter(c => !c.hidden && getComputedStyle(c).display !== 'none');
    if (!cards.some(c => c.dataset.projectCard === currentId)) cards = all;
    const i = cards.findIndex(c => c.dataset.projectCard === currentId);
    if (i < 0) return;
    [['next', 1, ui().nextUp || 'Next'], ['previous', -1, ui().previousUp || 'Previous']].forEach(([dir, step, word]) => {
      const button = detail.querySelector(`[data-neighbor="${dir}"]`);
      if (!button) return;
      const other = cards[i + step];
      button.hidden = !other;
      button.closest('.detail-footer')?.classList.toggle('is-single', !cards[i + 1] || !cards[i - 1]);
      if (!other || button.querySelector('.ed-next')) return;
      const number = other.querySelector('.project-index')?.textContent.trim() || '';
      const title = other.querySelector('.project-title')?.textContent.trim() || '';
      const img = other.querySelector('.artifact-main-frame img');
      const src = img ? (img.currentSrc || img.src) : '';
      button.classList.add('ed-next-button');
      if (dir === 'previous') button.classList.add('ed-prev-button');
      [...button.childNodes].forEach(n => { if (n.nodeType === 3 && n.textContent.trim()) { const w = el('span', 'ed-next-old'); n.replaceWith(w); w.append(n); } });
      button.dataset.band = String((all.indexOf(other) % 7) % 4);
      const kicker = dir === 'next' ? `${esc(word)} · ${esc(number)}` : `← ${esc(word)} · ${esc(number)}`;
      button.insertAdjacentHTML('beforeend', `<span class="ed-next"><span class="ed-next-text"><span class="ed-next-kicker" aria-hidden="true">${kicker}</span><span class="ed-next-title">${esc(title)}</span></span>${src ? `<span class="ed-next-sheet" aria-hidden="true"><img src="${esc(src)}" alt="" loading="lazy" decoding="async"></span>` : ''}</span>`);
    });
  };

  const decorate = () => {
    if (!detail.querySelector('.gallery')) return;
    decorateGallery(); decorateNext(); buildCabinet(); buildFolio();
  };
  new MutationObserver(records => { if (records.some(r => [...r.addedNodes].some(n => n.nodeType === 1 && (n.classList?.contains('detail-body') || n.classList?.contains('detail-head'))))) requestAnimationFrame(decorate); }).observe(detail, {childList: true});
  // Thumbnails are re-rendered when the gallery tab changes.
  const thumbHost = () => detail.querySelector('#gallery-thumbnails');
  let pending = 0;
  new MutationObserver(() => {
    if (thumbHost()) decorateGallery();
    if (detail.querySelector('.detail-story') && !detail.querySelector('.ed-cabinet') && !pending) pending = requestAnimationFrame(() => { pending = 0; decorate(); });
  }).observe(detail, {childList: true, subtree: true});
  new MutationObserver(() => { if (dialog.open) requestAnimationFrame(decorate); }).observe(root, {attributes: true, attributeFilter: ['lang']});
  dialog.addEventListener('close', () => { folio.hidden = true; stopLoupe(); });
  if (dialog.open) decorate();
})();

/* ---------- Tab title, focus on the title, thumbnail arrow keys, missing projects.
   Undo: delete this block. */
(() => {
  const root = document.documentElement;
  const {ui, openProjectId} = window.PortfolioSite;
  const dialog = document.getElementById('project-dialog');
  const detail = document.getElementById('project-detail');
  const baseTitle = document.title;
  const NOTE_FADE_AFTER_MS = 5200, NOTE_REMOVE_AFTER_MS = 6000; // the "project isn't here" note fades, then goes
  const SCROLL_TO_LIST_DELAY_MS = 50;                           // lets the note appear before the page scrolls

  // The browser tab names the open project. Focus lands on the title, not Close.
  const onProject = () => {
    if (!dialog?.open) return;
    const title = (detail?.querySelector('#project-title')?.textContent || '').trim();
    const want = title ? `${title} — Anna Ready` : baseTitle;
    if (document.title !== want) document.title = want;
    // The top bar names the project (the heading itself stays for screen readers and focus; stage.css hides it on desktop).
    const bar = dialog.querySelector('.dialog-title');
    if (!bar) return;
    const number = document.getElementById('explore-' + openProjectId())?.querySelector('.project-index')?.textContent.trim() || '';
    if (bar.firstElementChild.textContent !== number) bar.firstElementChild.textContent = number;
    if (bar.lastElementChild.textContent !== title) bar.lastElementChild.textContent = title;
  };
  if (dialog && detail) {
    new MutationObserver(onProject).observe(detail, {childList: true});
    new MutationObserver(() => {
      if (!dialog.open) { document.title = baseTitle; return; }
      onProject();
      setTimeout(() => {
        const h = detail.querySelector('#project-title');
        if (!h || document.querySelector('.zoom-view[open]')) return;
        const a = document.activeElement;
        if (a && a !== dialog && a !== document.body && !a.closest('.dialog-top')) return;
        h.setAttribute('tabindex', '-1'); h.focus({preventScroll: true});
      }, 120);
    }).observe(dialog, {attributes: true, attributeFilter: ['open']});
    // Direct links open the page before this script runs: focus the title once loaded.
    const focusTitle = () => { if (!dialog.open) return; onProject(); const h = detail.querySelector('#project-title'); const a = document.activeElement; if (h && (!a || a === document.body || a === dialog || a.closest('.dialog-top'))) { h.setAttribute('tabindex', '-1'); h.focus({preventScroll: true}); } };
    if (document.readyState === 'complete') setTimeout(focusTitle, 150); else window.addEventListener('load', () => setTimeout(focusTitle, 150));
  }

  // The thumbnail strip is one Tab stop; arrow keys move along it.
  const rove = () => {
    const strip = detail?.querySelector('#gallery-thumbnails'); if (!strip) return;
    const btns = [...strip.querySelectorAll('button')]; if (!btns.length) return;
    const cur = btns.find(b => b.getAttribute('aria-current') === 'true' || b.getAttribute('aria-pressed') === 'true' || b.classList.contains('active')) || btns[0];
    btns.forEach(b => { const t = b === cur ? '0' : '-1'; if (b.getAttribute('tabindex') !== t) b.setAttribute('tabindex', t); });
    if (!strip.dataset.roving) {
      strip.dataset.roving = '1';
      strip.addEventListener('keydown', e => {
        if (!/^Arrow(Left|Right)$/.test(e.key)) return;
        const list = [...strip.querySelectorAll('button')]; const i = list.indexOf(document.activeElement); if (i < 0) return;
        e.preventDefault(); e.stopPropagation();
        const n = list[Math.max(0, Math.min(list.length - 1, i + (e.key === 'ArrowRight' ? 1 : -1)))];
        n.click(); requestAnimationFrame(() => { (strip.querySelectorAll('button')[list.indexOf(n)] || n).focus(); });
      });
    }
  };
  if (detail) new MutationObserver(rove).observe(detail, {childList: true, subtree: true, attributes: true, attributeFilter: ['aria-current', 'aria-pressed', 'class']});

  // A link to a project that doesn't exist says so instead of failing silently.
  const missing = () => {
    const flagged = document.documentElement.dataset.missingProject;
    if (!flagged && !location.hash.startsWith('#project/')) return;
    const id = flagged || decodeURIComponent(location.hash.slice(9));
    delete document.documentElement.dataset.missingProject;
    if ((window.PORTFOLIO_PROJECTS || []).some(p => p.id === id)) return;
    const note = document.createElement('p');
    note.className = 'ed-missing'; note.setAttribute('role', 'status');
    note.textContent = ui().projectMissing || 'That project isn’t here.';
    document.body.append(note);
    setTimeout(() => note.classList.add('is-out'), NOTE_FADE_AFTER_MS);
    setTimeout(() => note.remove(), NOTE_REMOVE_AFTER_MS);
    const work = document.getElementById('work');
    if (work) setTimeout(() => work.scrollIntoView({block: 'start'}), SCROLL_TO_LIST_DELAY_MS);
  };
  if (document.readyState === 'complete') missing(); else window.addEventListener('load', missing);
  window.addEventListener('hashchange', () => { if (document.documentElement.dataset.missingProject) missing(); });
})();

/* ---------- Position "03 / 07", progress line, download sizes ---------------
   One motion vocabulary ("ink settling"): short, eased, plays once, then
   rests. Reduced motion: none of it runs, values are shown as printed. */
(() => {
  const root = document.documentElement;
  const still = window.__PORTFOLIO_STATIC__ === true;
  const dialog = document.getElementById('project-dialog');
  const detail = document.getElementById('project-detail');
  const {openProjectId} = window.PortfolioSite;

  // "03 / 07" between Previous and Next, and a thin ink progress line.
  const syncPosition = () => {
    if (!dialog?.open || !detail) return;
    const foot = detail.querySelector('.detail-footer');
    const cards = [...document.querySelectorAll('.project-collection > .project-card')].filter(c => !c.hidden && getComputedStyle(c).display !== 'none');
    const id = openProjectId();
    let list = cards.some(c => c.dataset.projectCard === id) ? cards : [...document.querySelectorAll('.project-collection > .project-card')];
    const i = list.findIndex(c => c.dataset.projectCard === id);
    if (!foot || i < 0) return;
    let pos = foot.querySelector('.ed-pos');
    if (!pos) { pos = document.createElement('p'); pos.className = 'ed-pos'; foot.querySelector('[data-neighbor="next"]')?.before(pos); }
    const pad = n => String(n).padStart(2, '0');
    const text = `${pad(i + 1)} / ${pad(list.length)}`;
    if (pos.textContent !== text) pos.textContent = text;
  };
  let bar = null;
  const scroller = () => (dialog && dialog.scrollHeight > dialog.clientHeight + 4 ? dialog : document.scrollingElement);
  const syncBar = () => {
    if (!bar) return;
    const s = scroller(); const max = s.scrollHeight - s.clientHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, s.scrollTop / max) : 0})`;
  };
  if (dialog && detail) {
    bar = document.createElement('span'); bar.className = 'ed-progress'; bar.setAttribute('aria-hidden', 'true');
    dialog.prepend(bar);
    dialog.addEventListener('scroll', syncBar, {passive: true});
    window.addEventListener('scroll', () => { if (dialog.open) syncBar(); }, {passive: true});
    new MutationObserver(() => requestAnimationFrame(() => { syncPosition(); syncBar(); })).observe(detail, {childList: true});
    new MutationObserver(() => { if (dialog.open) requestAnimationFrame(() => { syncPosition(); syncBar(); }); }).observe(dialog, {attributes: true, attributeFilter: ['open']});
  }

  // Downloads add their size to "PDF · 27 pages" (read from the server once).
  const sizes = new Map();
  const human = bytes => (bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`);
  const addSizes = () => {
    if (!detail || typeof fetch !== 'function') return;
    detail.querySelectorAll('.document-card').forEach(card => {
      const link = card.querySelector('a[download]'), fmt = card.querySelector('.document-format');
      if (!link || !fmt || fmt.dataset.sized) return;
      fmt.dataset.sized = '1';
      const href = link.getAttribute('href');
      const put = bytes => { if (bytes > 0 && !fmt.textContent.includes(' MB') && !fmt.textContent.includes(' KB')) fmt.textContent += ` · ${human(bytes)}`; };
      if (sizes.has(href)) { put(sizes.get(href)); return; }
      fetch(href, {method: 'HEAD'}).then(r => (r.ok ? +r.headers.get('content-length') : 0)).then(b => { sizes.set(href, b); put(b); }).catch(() => {});
    });
  };
  if (detail) new MutationObserver(() => requestAnimationFrame(addSizes)).observe(detail, {childList: true, subtree: true});
})();
