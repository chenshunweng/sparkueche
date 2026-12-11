#!/usr/bin/env node
/*
 * SparKüche weekly-offers guard — run after EVERY weekly data update,
 * before opening the offers PR.
 *
 *   node tools/check-offers.mjs
 *
 * Exit code 0 = clean. Non-zero = do not ship.
 *
 * Flyer link spec (root cause of the 2026-12-11 dead-link bug):
 * - Every market entry MUST carry `flyer`: the https URL the status line
 *   and market info link to. `source` is kept for compatibility; `flyer`
 *   wins when both exist.
 * - Lidl deep links (…/aktionsprospekt-DD-MM-YYYY-DD-MM-YYYY-<hash>/…)
 *   rotate and die when Lidl re-publishes. A deep link is only accepted
 *   when its embedded dates match this dataset's start/end; otherwise use
 *   the stable overview https://www.lidl.de/c/online-prospekte/s10005610
 *   (lists the current flyer first, never 404s).
 * - Weekly update checklist: refresh `flyer` together with prices, then
 *   run this script. The page hides the flyer link at runtime when the
 *   URL is missing or not https, so a bad link degrades to no link,
 *   never to a dead link.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const file = path.join(here, '..', 'weekly-offers.js');
const code = fs.readFileSync(file, 'utf8');

const sandbox = { window: {} };
new Function('window', code)(sandbox.window);
const data = sandbox.window.SPARK_WEEKLY;

const failures = [];
const fail = msg => failures.push(msg);
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const HOSTS = { Lidl: 'www.lidl.de', REWE: 'www.rewe.de', EDEKA: 'www.edeka.de' };

if (!data || typeof data !== 'object') fail('SPARK_WEEKLY missing or not an object');
else {
  if (!ISO.test(data.start || '')) fail(`start not ISO date: ${data.start}`);
  if (!ISO.test(data.end || '')) fail(`end not ISO date: ${data.end}`);
  if (ISO.test(data.start || '') && ISO.test(data.end || '') && data.end < data.start) fail('end before start');

  const markets = data.markets || {};
  for (const [name, m] of Object.entries(markets)) {
    const url = m.flyer || m.source;
    if (!url) { fail(`${name}: flyer/source missing`); continue; }
    let u;
    try { u = new URL(url); } catch { fail(`${name}: flyer not a URL: ${url}`); continue; }
    if (u.protocol !== 'https:') fail(`${name}: flyer must be https: ${url}`);
    if (HOSTS[name] && u.hostname !== HOSTS[name]) fail(`${name}: flyer host ${u.hostname} != ${HOSTS[name]}`);
    const deep = url.match(/aktionsprospekt-(\d{2})-(\d{2})-(\d{4})-(\d{2})-(\d{2})-(\d{4})/);
    if (deep) {
      const s = `${deep[3]}-${deep[2]}-${deep[1]}`, e = `${deep[6]}-${deep[5]}-${deep[4]}`;
      if (s !== data.start || e !== data.end) fail(`${name}: flyer deep link dates ${s}..${e} != dataset ${data.start}..${data.end} (stale flyer; refresh flyer or use the overview URL)`);
    }
    if (!m.checkedAt || !ISO.test(m.checkedAt)) fail(`${name}: checkedAt missing/not ISO`);
  }

  const products = data.products || [];
  if (!products.length) fail('products empty');
  const seen = new Set();
  for (const p of products) {
    if (!p.id) { fail('product without id'); continue; }
    if (seen.has(p.id)) fail(`duplicate product id: ${p.id}`);
    seen.add(p.id);
    if (!(Number.isInteger(p.price) && p.price > 0)) fail(`${p.id}: price not a positive integer (cents): ${p.price}`);
    if (p.market && !markets[p.market]) fail(`${p.id}: unknown market ${p.market}`);
    for (const k of ['start', 'end']) if (p[k] && !ISO.test(p[k])) fail(`${p.id}: ${k} not ISO: ${p[k]}`);
  }
  console.log(`markets: ${Object.keys(markets).join(', ')} · products: ${products.length} · ${data.start}..${data.end}`);
}

if (failures.length) {
  console.error(`check-offers FAILED (${failures.length}):`);
  for (const f of failures) console.error(' -', f);
  process.exit(1);
}
console.log('check-offers OK');
