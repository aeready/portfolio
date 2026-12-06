/* site-core.js — the knowledge the other scripts share, kept in one place.
   Owns: which project is open (the page history entry, else the address), which language's interface
   strings apply (the page's lang attribute), and the layout numbers that must agree with the CSS
   (the desktop and phone breakpoints, what counts as a portrait page).
   Promises: window.PortfolioSite exists before app.js, press.js and edition.js run, and never changes
   after load. Change a breakpoint here and in the CSS media queries, nowhere else. */
(() => {
  'use strict';
  const DESKTOP_MIN_WIDTH = 1001, PHONE_MAX_WIDTH = 760;
  window.PortfolioSite = Object.freeze({
    DESKTOP_MIN_WIDTH,
    DESKTOP_QUERY: `(min-width: ${DESKTOP_MIN_WIDTH}px)`,
    PHONE_QUERY: `(max-width: ${PHONE_MAX_WIDTH}px)`,
    PORTRAIT_RATIO: 1.15,   // a page taller than 1.15 × its width counts as portrait (a booklet)
    // The id of the open project: from the page history, or from the address when a link opened it directly.
    // Empty string when no project is open.
    openProjectId: () => history.state?.portfolioProject || (location.hash.startsWith('#project/') ? location.hash.slice(9) : ''),
    // Interface strings for the page's current language (empty object if the strings are missing).
    ui: () => window.PORTFOLIO_LOCALES?.[document.documentElement.lang === 'ko' ? 'ko' : 'en']?.ui || {},
  });
})();
