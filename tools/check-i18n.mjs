#!/usr/bin/env node
/*
 * SparKüche i18n guard — run after ANY copy change, before opening a PR.
 *
 *   cd tools && npm install && node check-i18n.mjs
 *
 * Exit code 0 = clean. Non-zero = missing or mixed-language copy; do not ship.
 * On failure this writes tools/i18n-missing.json (key + source text) so the
 * missing translations can be drafted. If DEEPL_API_KEY is set, draft German
 * translations are written to tools/i18n-draft-de.json for human review —
 * drafts are NEVER applied automatically.
 *
 * Checks:
 *  1. Every deText value is non-empty; template placeholder sets match zh/de.
 *  2. Long-form registry: every static text node with >= 8 CJK characters is
 *     keyed as a whole paragraph in deParagraphs, and every deParagraphs key
 *     still appears verbatim in index.html (copy/registry sync).
 *  3. German render (?lang=de, all views): no CJK residue outside the
 *     explicit whitelist below.
 *  4. Chinese render (?lang=zh, all views): no German long-sentence residue.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const indexPath = path.join(here, '..', 'index.html');
const html = fs.readFileSync(indexPath, 'utf8');

let JSDOM;
try {
  ({ JSDOM } = await import('jsdom'));
} catch {
  console.error('jsdom missing. Run: cd tools && npm install');
  process.exit(2);
}

const CJK = /[\u4e00-\u9fff]/;
const failures = [];
const missing = [];
const fail = (check, msg, entry) => {
  failures.push(`[${check}] ${msg}`);
  if (entry) missing.push(entry);
};

/* ---------- extract dictionaries ---------- */
function extractDicts() {
  const start = html.indexOf('const deText=');
  const end = html.indexOf('</script>', start);
  if (start < 0 || end < 0) throw new Error('deText block not found in index.html');
  const sandbox = {};
  new Function('sandbox', html.slice(start, end) +
    '\nsandbox.deText=deText;' +
    '\nsandbox.deParagraphs=(typeof deParagraphs!=="undefined")?deParagraphs:null;' +
    '\nsandbox.zhTemplates=(typeof zhTemplates!=="undefined")?zhTemplates:null;' +
    '\nsandbox.deTemplates=(typeof deTemplates!=="undefined")?deTemplates:null;')(sandbox);
  return sandbox;
}
const { deText, deParagraphs, zhTemplates, deTemplates } = extractDicts();
console.log(`deText keys: ${Object.keys(deText).length}`);
console.log(`deParagraphs: ${deParagraphs ? Object.keys(deParagraphs).length : 'MISSING'}`);
console.log(`templates: zh ${zhTemplates ? Object.keys(zhTemplates).length : 0} / de ${deTemplates ? Object.keys(deTemplates).length : 0}`);

/* ---------- check 1: completeness ---------- */
for (const [k, v] of Object.entries(deText)) {
  if (!v || !String(v).trim()) fail('completeness', `empty German value for key: ${k}`, { key: k, source: k, where: 'deText' });
}
if (!deParagraphs) fail('completeness', 'deParagraphs registry missing');
if (!zhTemplates || !deTemplates) fail('completeness', 'zhTemplates/deTemplates missing');
if (zhTemplates && deTemplates) {
  for (const k of Object.keys(zhTemplates)) {
    if (!Object.hasOwn(deTemplates, k)) fail('completeness', `template ${k} has no German version`, { key: k, source: zhTemplates[k], where: 'deTemplates' });
  }
  for (const k of Object.keys(deTemplates)) {
    if (!Object.hasOwn(zhTemplates, k)) fail('completeness', `template ${k} has no Chinese version`, { key: k, source: deTemplates[k], where: 'zhTemplates' });
  }
  const ph = s => [...String(s).matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort().join(',');
  for (const k of Object.keys(zhTemplates)) {
    if (Object.hasOwn(deTemplates, k) && ph(zhTemplates[k]) !== ph(deTemplates[k]))
      fail('completeness', `template ${k} placeholder mismatch: zh {${ph(zhTemplates[k])}} vs de {${ph(deTemplates[k])}}`);
  }
}

/* ---------- check 2: long-form registry coverage + sync ---------- */
function staticLongNodes() {
  const dom = new JSDOM(html, { url: 'https://example.com/?lang=zh' });
  const doc = dom.window.document;
  const out = new Set();
  const walker = doc.createTreeWalker(doc.body, dom.window.NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const p = n.parentElement;
    if (!p || p.closest('script,style,textarea,noscript')) continue;
    const t = n.nodeValue.trim();
    if (t && (t.match(/[\u4e00-\u9fff]/g) || []).length >= 8) out.add(t);
  }
  return out;
}
const longNodes = staticLongNodes();
console.log(`static long text nodes (>=8 CJK): ${longNodes.size}`);
if (deParagraphs) {
  for (const t of longNodes) {
    if (!Object.hasOwn(deParagraphs, t))
      fail('paragraphs', `long paragraph not keyed as a whole: ${t.slice(0, 80)}…`, { key: t, source: t, where: 'deParagraphs' });
  }
  for (const k of Object.keys(deParagraphs)) {
    if (!html.includes(k)) fail('paragraphs', `deParagraphs key no longer in index.html (copy changed?): ${k.slice(0, 80)}…`);
    const v = deParagraphs[k];
    const stripped = String(v).replaceAll('省饭购物清单', '');
    if (CJK.test(stripped)) fail('paragraphs', `German paragraph still contains CJK: ${k.slice(0, 60)}…`);
  }
}

/* ---------- render helpers ---------- */
function render(lang) {
  return new JSDOM(html, {
    url: `https://www.chenshunweng.com/sparkueche/?lang=${lang}`,
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse(window) {
      window.localStorage.setItem('sparkueche-lang', lang);
      window.scrollTo = () => {};
      window.HTMLElement.prototype.scrollIntoView = () => {};
    },
  });
}
function collectTexts(dom) {
  const doc = dom.window.document;
  const texts = [];
  const walker = doc.createTreeWalker(doc.body, dom.window.NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const p = n.parentElement;
    if (!p || p.closest('script,style,textarea')) continue;
    const t = n.nodeValue.trim();
    if (t) texts.push({ text: t, noscript: !!p.closest('noscript') });
  }
  doc.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(el => {
    for (const a of ['placeholder', 'aria-label', 'title', 'alt']) {
      const v = el.getAttribute(a);
      if (v && v.trim()) texts.push({ text: v.trim(), noscript: false, attr: a });
    }
  });
  return texts;
}
const tick = () => new Promise(r => setTimeout(r, 40));
async function renderAllViews(lang) {
  const dom = render(lang);
  const all = new Map();
  const add = () => collectTexts(dom).forEach(x => all.set(x.text, x));
  await tick(); add();
  for (const view of ['offers', 'recipes', 'cart', 'savings', 'plan']) {
    // The page re-localizes via MutationObserver on a microtask; wait for it
    // so the scan measures the settled UI, not the pre-localization frame.
    try { dom.window.switchView(view); await tick(); add(); } catch { /* view switch best-effort */ }
  }
  try { dom.window.openSettings && dom.window.openSettings(); await tick(); add(); } catch { /* best-effort */ }
  return [...all.values()];
}

/* ---------- check 3: German render CJK residue ---------- */
// Explicit whitelist — every entry needs a reason.
const DE_WHITELIST = [
  { sub: '省饭购物清单', why: 'Apple Reminders list name the user must create verbatim' },
  { exact: '中文', why: 'language toggle label' },
  { sub: 'Deutsch / 中文', why: 'language toggle aria-label' },
  { sub: '(DE/中文)', why: 'search placeholder tells German users Chinese search terms work' },
  { noscript: true, why: 'noscript fallback is bilingual by design (no JS to localize)' },
];
// Recipe creator channel names are proper nouns and stay in Chinese in both
// UIs. Derive them from the recipe data so new creators don't false-fail.
const AUTHOR_NAMES = [...new Set([...html.matchAll(/"author":"([^"]+)"/g)].map(m => m[1]))];
function deAllowed(x) {
  if (DE_WHITELIST.some(w =>
    (w.noscript && x.noscript) ||
    (w.exact && x.text === w.exact) ||
    (w.sub && x.text.replaceAll(w.sub, '').match(CJK) === null && x.text.includes(w.sub)))) return true;
  let t = x.text;
  for (const a of AUTHOR_NAMES) t = t.replaceAll(a, '');
  t = t.replaceAll('省饭购物清单', '');
  return !CJK.test(t);
}
const deTexts = await renderAllViews('de');
let deResidue = 0;
for (const x of deTexts) {
  if (CJK.test(x.text) && !deAllowed(x)) {
    deResidue++;
    fail('de-render', `CJK residue in German render: ${x.text.slice(0, 120)}`, { key: x.text, source: x.text, where: 'de-render' });
  }
}
console.log(`de render: ${deTexts.length} texts, CJK residue ${deResidue}`);

/* ---------- check 4: Chinese render German residue ---------- */
const DE_STOP = new Set(['der','die','das','und','nicht','mit','für','von','im','am','ist','sind','werden','bitte','keine','alle','diese','dieser','wird','auch','oder','nach','bei','aus','zum','zur','ein','eine','einen','einem','über','unter','ohne','gegen','zwischen','während','wegen','trotz','statt','innerhalb','außerhalb']);
const ZH_WHITELIST_SUB = ['Müllerstr', 'Lidl Plus', 'Apple', 'SparKüche', 'Berlin', 'JavaScript', 'JSON', 'Safari', 'iPhone', 'Mac', 'YouTube', 'Bilibili', 'Douyin', 'Xiaohongshu', 'Mapo Tofu', 'Kung-Pao', 'Insalata Caprese', 'Kerrygold', 'Delverde', 'Rama Cremefine', 'Kærgården', 'Rougette', 'ASC', 'HHZ'];
const zhTexts = await renderAllViews('zh');
let zhResidue = 0;
for (const x of zhTexts) {
  if (x.noscript) continue;
  let t = x.text;
  for (const w of ZH_WHITELIST_SUB) t = t.replaceAll(w, '');
  const words = t.toLowerCase().split(/[^a-zäöüß]+/).filter(Boolean);
  let run = 0, maxRun = 0;
  for (const w of words) { run = DE_STOP.has(w) ? run + 1 : 0; maxRun = Math.max(maxRun, run); }
  if (maxRun >= 3) {
    zhResidue++;
    fail('zh-render', `German long-sentence residue in Chinese render: ${x.text.slice(0, 120)}`);
  }
}
// German sentence-length dictionary values must not leak into the Chinese
// render. Short values are product/ingredient names from the flyers, which
// the Chinese UI shows as source names by design.
const zhJoined = zhTexts.map(x => x.text).join('\n');
for (const v of Object.values(deText)) {
  const s = String(v);
  if (s.split(/\s+/).length >= 6 && s.length >= 24 && zhJoined.includes(s) && !ZH_WHITELIST_SUB.some(w => s.includes(w))) {
    zhResidue++;
    fail('zh-render', `German dictionary value visible in Chinese render: ${s.slice(0, 100)}`);
  }
}
console.log(`zh render: ${zhTexts.length} texts, German residue ${zhResidue}`);

/* ---------- report ---------- */
if (failures.length) {
  console.error(`\nFAILED (${failures.length}):`);
  failures.forEach(f => console.error(' - ' + f));
  const missingPath = path.join(here, 'i18n-missing.json');
  fs.writeFileSync(missingPath, JSON.stringify({ generatedAt: new Date().toISOString(), missing }, null, 1));
  console.error(`\nMissing-key list written to ${missingPath} (${missing.length} entries). Draft translations from it, review, then merge into deParagraphs/deTemplates/deText.`);

  if (process.env.DEEPL_API_KEY && missing.length) {
    console.error('DEEPL_API_KEY set: drafting translations for review (not applied)…');
    const drafts = [];
    for (const m of missing) {
      try {
        const res = await fetch('https://api-free.deepl.com/v2/translate', {
          method: 'POST',
          headers: { Authorization: `DeepL-Auth-Key ${process.env.DEEPL_API_KEY}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: [m.source], source_lang: 'ZH', target_lang: 'DE' }),
        });
        const j = await res.json();
        drafts.push({ key: m.key, source: m.source, draftDe: j.translations?.[0]?.text || null, status: 'pending-review' });
      } catch (e) {
        drafts.push({ key: m.key, source: m.source, draftDe: null, status: 'draft-failed: ' + e.message });
      }
    }
    const draftPath = path.join(here, 'i18n-draft-de.json');
    fs.writeFileSync(draftPath, JSON.stringify({ generatedAt: new Date().toISOString(), note: 'Machine drafts for human review only. Never ship without review.', drafts }, null, 1));
    console.error(`Drafts written to ${draftPath}. Review terminology (Angebote/Rezepte/Wochenplan/Einkaufsliste/Budget) before merging.`);
  }
  process.exit(1);
}
console.log('\nAll i18n checks passed.');
