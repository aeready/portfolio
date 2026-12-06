#!/usr/bin/env node
// Rewrites the generated parts of web/index.html (everything between the marker comments):
//   cards    the English project cards, rendered from projects.js + preview-assets.js with the SAME
//            renderer the browser uses (web/cards.js), so no-JS visitors and search engines see them
//            and app.js only has to hydrate them
//   scripts  the single hashed script bundle (run scripts/build-js.mjs first)
//   ko-font  the Korean font files, read by press-boot.js/app.js to warm the font when Korean is chosen
// It also fills every English text in the page from web/locales.js, the one source of the words: the inside of
// each data-i18n element, the aria-label / alt / src of each data-i18n-* attribute, the <title> and the
// meta description. Edit the words in locales.js, never in index.html, then run the build. (Before this, the
// HTML and locales.js each held a copy and 17 of them had drifted apart.)
//
//   node scripts/build-html.mjs          rewrite index.html
//   node scripts/build-html.mjs --check  exit 1 if index.html is stale
import {readFileSync, writeFileSync, readdirSync} from 'node:fs';
import {join, dirname, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const web = join(dirname(fileURLToPath(import.meta.url)), '..', 'web');
const file = join(web, 'index.html');

function cards() {
  const window = {};
  const context = vm.createContext({window, console});
  for (const f of ['preview-assets.js', 'projects.js', 'locales.js', 'cards.js']) vm.runInContext(readFileSync(join(web, f), 'utf8'), context, {filename: f});
  const {renderCard, ORDER} = window.PortfolioCards;
  const ui = window.PORTFOLIO_LOCALES.en.ui;
  const t = (key, vars = {}) => { if (ui[key] === undefined) throw Error('Missing translation: ' + key); return ui[key].replace(/\{(\w+)\}/g, (_, n) => String(vars[n] ?? '')); };
  const projects = [...window.PORTFOLIO_PROJECTS].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
  if (projects.length !== ORDER.length) throw Error('ORDER in cards.js does not match projects.js');
  return projects.map((p, i) => renderCard(p, i, {t, variants: window.PORTFOLIO_PREVIEWS, pending: false})).map(h => '      ' + h).join('\n');
}
function scripts() {
  const bundle = readdirSync(web).find(f => /^site--[a-f0-9]{12}\.js$/.test(f));
  if (!bundle) throw Error('No script bundle: run node scripts/build-js.mjs first');
  return `  <script defer src="${bundle}"></script>`;
}
function koFonts() {
  const fonts = readdirSync(join(web, 'assets/fonts')).filter(f => /^NotoSans-Korean-site(-Bold)?--[a-f0-9]{12}\.woff2$/.test(f)).sort();
  return `  <meta name="ko-fonts" content="${fonts.map(f => 'assets/fonts/' + f).join(',')}">`;
}
// English strings from locales.js: {page, ui}.
function englishText() {
  const window = {};
  vm.runInContext(readFileSync(join(web, 'locales.js'), 'utf8'), vm.createContext({window, console}), {filename: 'locales.js'});
  return window.PORTFOLIO_LOCALES.en;
}
const escapeAttribute = value => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const escapeText = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Index where the inside of the element ends, and just after its closing tag, for an element whose start tag ended at `from`.
function findElementEnd(html, tag, from) {
  const re = new RegExp(`<(/?)${tag}\\b[^>]*?(/?)>`, 'gi');
  re.lastIndex = from;
  let depth = 1, m;
  while ((m = re.exec(html))) {
    if (m[1]) { if (--depth === 0) return {innerEnd: m.index, end: re.lastIndex}; }
    else if (!m[2]) depth++;
  }
  throw Error(`No closing </${tag}> after position ${from}`);
}
const setAttribute = (startTag, name, value) => {
  const existing = new RegExp(`(\\s${name}=")[^"]*(")`);
  if (existing.test(startTag)) return startTag.replace(existing, (_, a, b) => `${a}${escapeAttribute(value)}${b}`);
  return startTag.replace(/\s*\/?>$/, ending => ` ${name}="${escapeAttribute(value)}"${ending}`);
};
export function fillEnglishText(html, {page, ui}) {
  let out = '', pos = 0, m;
  const startTag = /<([a-z][a-z0-9]*)\b([^>]*)>/gi;
  while ((m = startTag.exec(html))) {
    const [whole, tag, attributes] = m;
    let tagText = whole;
    for (const [, attribute, key] of attributes.matchAll(/\sdata-i18n-(aria-label|alt|src)="([^"]+)"/g)) {
      if (page[key] === undefined) throw Error(`No English text for data-i18n-${attribute}="${key}"`);
      tagText = setAttribute(tagText, attribute, page[key]);
    }
    out += html.slice(pos, m.index) + tagText;
    pos = m.index + whole.length;
    const textKey = /\sdata-i18n="([^"]+)"/.exec(attributes)?.[1];
    if (textKey && !whole.endsWith('/>')) {
      if (page[textKey] === undefined) throw Error(`No English text for data-i18n="${textKey}"`);
      const {innerEnd} = findElementEnd(html, tag, pos);
      out += page[textKey];
      pos = startTag.lastIndex = innerEnd;
    }
  }
  out += html.slice(pos);
  return out
    .replace(/(<title>)[\s\S]*?(<\/title>)/, (_, a, b) => `${a}${escapeText(ui.siteTitle)}${b}`)
    .replace(/(<meta name="description" content=")[^"]*(")/, (_, a, b) => `${a}${escapeAttribute(ui.description)}${b}`);
}
const replaceBlock = (html, name, body) => {
  const re = new RegExp(`(<!--${name}:start-->)[\\s\\S]*?(<!--${name}:end-->)`);
  if (!re.test(html)) throw Error(`index.html has no <!--${name}:start-->…<!--${name}:end--> markers`);
  return html.replace(re, (_, a, b) => `${a}\n${body}\n${b}`);
};
export function build() {
  let html = readFileSync(file, 'utf8');
  html = replaceBlock(html, 'cards', cards());
  html = replaceBlock(html, 'scripts', scripts());
  html = replaceBlock(html, 'ko-font', koFonts());
  html = fillEnglishText(html, englishText());
  return html;
}
if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) { // comparing paths, not URLs, so it also runs on Windows
  const built = build();
  if (process.argv.includes('--check')) {
    if (built !== readFileSync(file, 'utf8')) { console.error('web/index.html is stale: run node scripts/build-js.mjs && node scripts/build-html.mjs'); process.exit(1); }
    console.log('web/index.html is current'); process.exit(0);
  }
  writeFileSync(file, built);
  console.log('web/index.html updated (project cards, script bundle, Korean font hints, English text from locales.js)');
}
