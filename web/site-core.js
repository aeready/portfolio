/* site-core.js — the knowledge the other scripts share, kept in one place.
   Owns: which project is open (the page history entry, else the address), which language's interface
   strings apply (the page's lang attribute), the browser's storage and clipboard (so no other script
   touches those APIs or needs its own try/catch), and the layout numbers that must agree with the CSS
   (the desktop and phone breakpoints). What counts as a portrait page lives in viewer-rules.js.
   Promises: window.PortfolioSite exists before app.js, press.js and edition.js run, and never changes
   after load. Change a breakpoint here and in the CSS media queries, nowhere else. */
(() => {
  'use strict';
  const DESKTOP_MIN_WIDTH = 1001, PHONE_MAX_WIDTH = 760;
  window.PortfolioSite = Object.freeze({
    DESKTOP_MIN_WIDTH,
    DESKTOP_QUERY: `(min-width: ${DESKTOP_MIN_WIDTH}px)`,
    PHONE_QUERY: `(max-width: ${PHONE_MAX_WIDTH}px)`,
    // The id of the open project: from the page history, or from the address when a link opened it directly.
    // Empty string when no project is open.
    openProjectId: () => history.state?.portfolioProject || (location.hash.startsWith('#project/') ? location.hash.slice(9) : ''),
    // The visitor's saved language, 'ko' or 'en' ('en' when nothing is saved or storage is blocked).
    savedLanguage: () => {
      try { return localStorage.getItem('portfolio-language') === 'ko' ? 'ko' : 'en'; } catch { return 'en'; }
    },
    // Remembers the language for next visit. Storage can be blocked (private windows), so failing is silent:
    // the choice then lasts for this visit only.
    saveLanguage: language => {
      try { localStorage.setItem('portfolio-language', language); } catch { /* storage blocked: not saved */ }
    },
    // Copies text to the clipboard. Rejects when the browser has no clipboard or refuses, so the caller can show a fallback.
    copyText: async text => {
      if (!navigator.clipboard?.writeText) throw Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text);
    },
    // Interface strings for the page's current language (empty object if the strings are missing).
    ui: () => window.PORTFOLIO_LOCALES?.[document.documentElement.lang === 'ko' ? 'ko' : 'en']?.ui || {},
  });
})();
