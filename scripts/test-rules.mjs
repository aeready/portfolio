#!/usr/bin/env node
// Unit tests for web/viewer-rules.js: the viewer's rules, with no browser and no fake page.
// Loads the real project data so the rules are checked against the real galleries.
//
//   node scripts/test-rules.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';

const web = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../web');
const window = {};
const context = vm.createContext({window, console});
for (const file of ['preview-assets.js', 'projects.js', 'viewer-rules.js']) vm.runInContext(fs.readFileSync(path.join(web, file), 'utf8'), context, {filename: file});
const rules = window.PortfolioRules;
const projects = window.PORTFOLIO_PROJECTS;
const previews = window.PORTFOLIO_PREVIEWS;
const byId = id => projects.find(p => p.id === id);
const checks = [];
const test = (name, fn) => { fn(); checks.push(name); };

test('the rules module is frozen and exposes only plain functions and numbers', () => {
  assert.ok(Object.isFrozen(rules));
  for (const [key, value] of Object.entries(rules)) assert.ok(['function', 'number'].includes(typeof value), key);
});

test('categories: counts match the project records', () => {
  assert.equal(rules.projectsInCategory(projects, 'all').length, 5);
  assert.equal(rules.projectsInCategory(projects, 'training').length, 3);
  assert.equal(rules.projectsInCategory(projects, 'curriculum').length, 2);
  assert.equal(rules.projectsInCategory(projects, 'apps').length, 1);
});

test('localizing: English returns the record itself; Korean swaps text and captions but keeps files', () => {
  const p = byId('reading-for-meaning');
  assert.equal(rules.localizeProject(p, 'en'), p);
  const ko = rules.localizeProject(p, 'ko');
  assert.equal(ko.title, p.ko.title);
  assert.equal(ko.slides.length, p.slides.length);
  assert.equal(ko.slides[0][0], p.slides[0][0], 'same file');
  assert.equal(ko.slides[0][1], p.ko.slides[0][0], 'Korean caption');
  assert.equal(ko.bookSlides.length, p.bookSlides.length);
  assert.equal(ko.documents[0][0], p.documents[0][0]);
  assert.equal(rules.localizeProject(byId('teacher-development'), 'ko').bookSlides, undefined, 'no book, no book slides');
});

test('galleries: the right slide list and the book rule', () => {
  const p = byId('reading-for-meaning');
  assert.equal(rules.slidesOf(p, 'slides'), p.slides);
  assert.equal(rules.slidesOf(p, 'bookSlides'), p.bookSlides);
  assert.equal(rules.startsAsSpread(p, 'bookSlides'), true);
  assert.equal(rules.startsAsSpread(p, 'slides'), false);
  assert.equal(rules.startsAsSpread(byId('epik-music'), 'bookSlides'), false);
  assert.equal(rules.startsAsSpread(null, 'bookSlides'), false);
});

test('portrait pages become spreads only on desktop', () => {
  const portrait = {width: 980, height: 1268}, landscape = {width: 1440, height: 810};
  assert.equal(rules.isSpreadLayout(portrait, true), true);
  assert.equal(rules.isSpreadLayout(portrait, false), false);
  assert.equal(rules.isSpreadLayout(landscape, true), false);
  assert.equal(rules.isSpreadLayout(undefined, true), false);
  assert.equal(rules.isSpreadLayout({width: 100, height: 114}, true), false, 'just under 1.15 times the width is not portrait');
  assert.equal(rules.isSpreadLayout({width: 100, height: 116}, true), true, 'just over is');
  const first = id => previews[byId(id).slides[0][0]];
  assert.equal(rules.isSpreadLayout(first('classkind'), true), false, 'ClassKind screens are landscape');
  assert.equal(rules.isSpreadLayout(first('epik-music'), true), false, 'EPIK slides are landscape');
});

test('spreadStart: first slide of the spread that holds an index', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5].map(i => rules.spreadStart(i, false)), [0, 1, 1, 3, 3, 5]);
  assert.deepEqual([0, 1, 2, 3, 4, 5].map(i => rules.spreadStart(i, true)), [0, 0, 2, 2, 4, 4]);
});

const walk = (count, startsAsSpread, direction) => {
  const seen = [0];
  let index = 0;
  for (let n = 0; n < count * 2; n++) {
    const next = rules.stepIndex({index, direction: 1, count, spread: true, startsAsSpread});
    if (next === index) break;
    seen.push(index = next);
  }
  return seen;
};

test('stepping a booklet that opens on its cover: 1, 2–3, 4–5 … and back', () => {
  assert.deepEqual(walk(18, false), [0, 1, 3, 5, 7, 9, 11, 13, 15, 17]);
  let index = 17;
  const back = [index];
  for (let n = 0; n < 30; n++) { const prev = rules.stepIndex({index, direction: -1, count: 18, spread: true, startsAsSpread: false}); if (prev === index) break; back.push(index = prev); }
  assert.deepEqual(back, [17, 15, 13, 11, 9, 7, 5, 3, 1, 0]);
});

test('stepping a booklet that opens on a spread: 1–2, 3–4, 5–6', () => {
  // The last step lands on the final page (5); the viewer then snaps it back to its spread start (4) when drawing.
  assert.deepEqual(walk(6, true), [0, 2, 4, 5]);
  assert.equal(rules.spreadStart(5, true), 4);
  assert.equal(rules.stepIndex({index: 4, direction: 1, count: 6, spread: true, startsAsSpread: true}), 5);
  assert.equal(rules.stepIndex({index: 2, direction: -1, count: 6, spread: true, startsAsSpread: true}), 0);
  assert.equal(rules.stepIndex({index: 0, direction: -1, count: 6, spread: true, startsAsSpread: true}), 0);
});

test('stepping single pages: one at a time, never past either end', () => {
  const step = (index, direction) => rules.stepIndex({index, direction, count: 8, spread: false, startsAsSpread: false});
  assert.equal(step(0, 1), 1);
  assert.equal(step(7, 1), 7);
  assert.equal(step(0, -1), 0);
  assert.equal(step(3, -1), 2);
});

test('what a spread shows: cover alone, facing pages, the last page beside "The end"', () => {
  const slides = Array.from({length: 18}, (_, i) => [`page-${i + 1}`]); // an 18-page portrait booklet
  const view = index => rules.spreadView({slides, index, spread: true, startsAsSpread: false});
  const cover = view(0);
  assert.deepEqual({pair: cover.pair, showEnd: cover.showEnd, isCover: cover.isCover, label: cover.label, previousDisabled: cover.previousDisabled, nextDisabled: cover.nextDisabled}, {pair: null, showEnd: false, isCover: true, label: '1', previousDisabled: true, nextDisabled: false});
  const middle = view(1);
  assert.equal(middle.pair, slides[2]);
  assert.equal(middle.label, '2–3');
  assert.equal(middle.lastShown, 2);
  assert.equal(middle.isCover, false);
  const last = view(17);
  assert.equal(last.pair, null);
  assert.equal(last.showEnd, true, 'page 18 stands alone, so the facing page says "The end"');
  assert.equal(last.nextDisabled, true);
  assert.equal(view(15).label, '16–17');
  assert.equal(view(15).nextDisabled, false, 'page 18 is still ahead');
});

test('spreadView with a book that opens on a spread has no closed cover', () => {
  const slides = byId('reading-for-meaning').bookSlides;
  const first = rules.spreadView({slides, index: 0, spread: true, startsAsSpread: true});
  assert.equal(first.isCover, false);
  assert.equal(first.pair, slides[1]);
  assert.equal(first.label, '1–2');
});

test('without spreads every page stands alone', () => {
  const slides = byId('epik-music').slides;
  const view = rules.spreadView({slides, index: 3, spread: false, startsAsSpread: false});
  assert.deepEqual({pair: view.pair, showEnd: view.showEnd, isCover: view.isCover, label: view.label, lastShown: view.lastShown}, {pair: null, showEnd: false, isCover: false, label: '4', lastShown: 3});
  assert.equal(rules.spreadView({slides, index: slides.length - 1, spread: false, startsAsSpread: false}).nextDisabled, true);
});

test('neighbor project: wraps around, and falls back to all projects when the current one is filtered out', () => {
  const all = ['a', 'b', 'c', 'd'].map(id => ({id}));
  const visible = [all[1], all[2]];
  assert.equal(rules.neighborProject(visible, all, 'c', 1).id, 'b', 'wraps within the filtered list');
  assert.equal(rules.neighborProject(visible, all, 'b', -1).id, 'c');
  assert.equal(rules.neighborProject(visible, all, 'a', 1).id, 'b', 'a is not visible, so the full list is used');
  assert.equal(rules.neighborProject(visible, all, 'a', -1).id, 'd');
  assert.equal(rules.neighborProject(all, all, 'd', 1).id, 'a');
});

test('swipes: long, mostly sideways movements only', () => {
  assert.equal(rules.swipeDirection(-50, 0), 1, 'left swipe goes forward');
  assert.equal(rules.swipeDirection(50, 0), -1, 'right swipe goes back');
  assert.equal(rules.swipeDirection(44, 0), 0, 'too short');
  assert.equal(rules.swipeDirection(-50, 40), 0, 'too diagonal');
  assert.equal(rules.swipeDirection(-60, 40), 1);
});

test('folder tabs: arrows stop at the ends, Home and End jump, other keys are ignored', () => {
  assert.equal(rules.stepTab(0, 'ArrowRight', 4), 1);
  assert.equal(rules.stepTab(3, 'ArrowRight', 4), 3, 'no wrap at the end');
  assert.equal(rules.stepTab(0, 'ArrowLeft', 4), 0, 'no wrap at the start');
  assert.equal(rules.stepTab(-1, 'ArrowRight', 4), 0, 'from no open tab the first one opens');
  assert.equal(rules.stepTab(2, 'Home', 4), 0);
  assert.equal(rules.stepTab(1, 'End', 4), 3);
  assert.equal(rules.stepTab(1, 'x', 4), null);
  assert.equal(rules.stepTab(0, 'ArrowRight', 0), null, 'no tabs');
});

test('folder sheet: a long downward drag at the top of the sheet dismisses it', () => {
  assert.equal(rules.sheetDismissed(64, 0), true);
  assert.equal(rules.sheetDismissed(63, 0), false, 'too short');
  assert.equal(rules.sheetDismissed(120, 40), false, 'the sheet is scrolled: the drag scrolls it back instead');
  assert.equal(rules.sheetDismissed(-80, 0), false, 'upward drags never dismiss');
});

console.log(JSON.stringify({status: 'passed', tests: checks.length, checks}));
