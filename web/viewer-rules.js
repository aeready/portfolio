/* viewer-rules.js — the rules of the project viewer, with no page in them.
   Owns: which project records a category shows, what a project looks like in Korean, which slides a
   gallery has, what counts as a portrait page and as a two-page spread, how Next / Previous move
   through single pages and spreads, what a spread shows (facing page, "The end" page, counter label,
   which buttons are disabled), the neighbor project with wrap-around, and what counts as a swipe.
   Needs: nothing. Inputs are plain data (project records, slide lists, numbers); outputs are plain data.
   Promises: pure functions; no DOM, no storage, no browser state. app.js keeps the state (which slide is
   open) and the drawing; this file decides. Tested without a browser by scripts/test-rules.mjs. */
(() => {
  'use strict';
  const SHEET_DISMISS_PX = 64;            // a downward drag this long dismisses a folder sheet
  const PORTRAIT_RATIO = 1.15;            // a page taller than 1.15 × its width counts as portrait (a booklet)
  const SWIPE_MIN_DISTANCE_PX = 45;       // a swipe must travel at least this far…
  const SWIPE_SIDEWAYS_BIAS = 1.4;        // …and be this many times more sideways than vertical

  // Projects shown under a category filter ('all' shows every project).
  const projectsInCategory = (projects, category) => projects.filter(p => category === 'all' || p.categories.includes(category));

  // A project record in the given language: Korean text replaces English; slide, document and book entries
  // keep their file and swap their captions.
  const localizeProject = (project, language) => {
    if (language === 'en') return project;
    return {...project, ...project.ko,
      slides: project.slides.map((slide, i) => [slide[0], ...project.ko.slides[i]]),
      documents: project.documents.map((doc, i) => [doc[0], ...project.ko.documents[i]]),
      bookSlides: project.bookSlides?.map((slide, i) => [slide[0], ...project.ko.bookSlides[i]])};
  };

  // The slide list of a gallery tab ('slides' or 'bookSlides').
  const slidesOf = (project, gallery) => gallery === 'bookSlides' ? project.bookSlides : project.slides;

  // True when the book gallery opens already on a spread (cover and page 2 together), not on a lone cover.
  const startsAsSpread = (project, gallery) => gallery === 'bookSlides' && Boolean(project?.bookStartsAsSpread);

  // Booklet spreads: on desktop, a gallery of portrait pages is shown as an open booklet (the cover alone,
  // then pages side by side: 2–3, 4–5 …). `firstPageVariant` is the {width, height} of the first slide.
  const isSpreadLayout = (firstPageVariant, isDesktop) => isDesktop && !!firstPageVariant && firstPageVariant.height > firstPageVariant.width * PORTRAIT_RATIO;

  // The first slide of the spread that contains `index`.
  const spreadStart = (index, startsAsSpreadGallery) => startsAsSpreadGallery ? index - (index % 2) : (index === 0 ? 0 : (index % 2 ? index : index - 1));

  // Where Next (direction 1) or Previous (-1) goes from `index`. One page at a time, or one spread at a time.
  const stepIndex = ({index, direction, count, spread, startsAsSpread: startsAsSpreadGallery}) => {
    const last = count - 1;
    if (!spread) return Math.max(0, Math.min(last, index + direction));
    const start = spreadStart(index, startsAsSpreadGallery);
    if (startsAsSpreadGallery) return direction > 0 ? Math.min(last, start + 2) : Math.max(0, start - 2);
    return direction > 0 ? Math.min(last, start === 0 ? 1 : start + 2) : (start <= 1 ? 0 : start - 2);
  };

  // What the gallery shows at `index`: the facing page (null when alone), whether the last page stands alone
  // beside "The end", whether this is the closed cover, the counter label ("2–3"), and the button states.
  const spreadView = ({slides, index, spread, startsAsSpread: startsAsSpreadGallery}) => {
    const bookletOpen = index > 0 || startsAsSpreadGallery;
    const pair = spread && bookletOpen && slides[index + 1] ? slides[index + 1] : null;
    const lastShown = pair ? index + 1 : index;
    return {
      pair,
      showEnd: spread && bookletOpen && !pair,
      isCover: spread && index === 0 && !startsAsSpreadGallery,
      lastShown,
      label: pair ? `${index + 1}–${index + 2}` : `${index + 1}`,
      previousDisabled: index === 0,
      nextDisabled: lastShown >= slides.length - 1,
    };
  };

  // The project Next (1) or Previous (-1) opens: within the filtered list if the current project is in it,
  // otherwise within all projects; wraps around at both ends.
  const neighborProject = (visibleProjects, allProjects, currentId, direction) => {
    const list = visibleProjects.some(p => p.id === currentId) ? visibleProjects : allProjects;
    const i = list.findIndex(p => p.id === currentId);
    return list[(i + direction + list.length) % list.length];
  };

  // 1 (next) or -1 (previous) for a horizontal swipe of (dx, dy) pixels; 0 when it is not a swipe.
  const swipeDirection = (dx, dy) => {
    if (Math.abs(dx) < SWIPE_MIN_DISTANCE_PX || Math.abs(dx) < Math.abs(dy) * SWIPE_SIDEWAYS_BIAS) return 0;
    return dx < 0 ? 1 : -1;
  };

  // Folder tabs: the tab a key moves to (null when it is not a tab key). Arrows stop at the ends; the open tab can be -1 (none).
  const stepTab = (current, key, count) => {
    if (!count) return null;
    if (key === 'ArrowRight' || key === 'ArrowDown') return Math.min(count - 1, current + 1);
    if (key === 'ArrowLeft' || key === 'ArrowUp') return Math.max(0, current - 1);
    if (key === 'Home') return 0;
    if (key === 'End') return count - 1;
    return null;
  };

  // Whether a downward drag of dy pixels on a folder sheet, whose own scroll is at scrollTop, should put the sheet away.
  const sheetDismissed = (dy, scrollTop) => dy >= SHEET_DISMISS_PX && scrollTop <= 0;

  window.PortfolioRules = Object.freeze({PORTRAIT_RATIO, stepTab, sheetDismissed, projectsInCategory, localizeProject, slidesOf, startsAsSpread, isSpreadLayout, spreadStart, stepIndex, spreadView, neighborProject, swipeDirection});
})();
