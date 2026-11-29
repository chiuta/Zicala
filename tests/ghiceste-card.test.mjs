// ZICALA 2.4.0 — „Ghicește sfârșitul” (fără clasament) și cardul de partajat desenat local pe canvas.
// Rulare: node tests/ghiceste-card.test.mjs   (Playwright + Chromium headless, rețea blocată; PW_ROOT / CHROMIUM_PATH opționale)
import {createRequire} from 'module';
import path from 'node:path';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const APP = 'file://' + path.join(HERE, '..', 'index.html');
let pass = 0, fail = 0;
const ok = (c, n, i) => { if (c) { pass++; console.log('  ok   ' + n); } else { fail++; console.log('  FAIL ' + n + (i === undefined ? '' : ' ' + JSON.stringify(i).slice(0, 400))); } };
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const DAY = new Date('2026-10-26T12:00:00Z');
async function open(locale = 'ro-RO') {
  const ctx = await browser.newContext({viewport: {width: 1100, height: 900}, locale, acceptDownloads: true});
  const reqs = [], errs = [];
  await ctx.route(/^https?:/, r => { reqs.push(r.request().url()); r.abort(); });
  const page = await ctx.newPage();
  page.on('pageerror', e => errs.push(e.message));
  page.on('console', m => { if (m.type() === 'error' || /Content Security Policy|Refused to/i.test(m.text())) errs.push(m.text()); });
  await page.clock.setFixedTime(DAY);
  await page.goto(APP); await page.waitForTimeout(500);
  return {ctx, page, reqs, errs};
}
console.log('ZICALA — ghicește sfârșitul + card');
{
  const {ctx, page, reqs, errs} = await open();
  await page.click('#tG'); await page.waitForTimeout(100);
  ok(await page.$eval('#gG', e => !e.hidden) && await page.$eval('#gM', e => e.hidden), 'fila „Ghicește sfârșitul” se deschide');
  const q = await page.evaluate(() => GS.g.qs.map(x => ({n: x.opts.length, u: new Set(x.opts).size, a: x.opts[x.ans], t: x.t, l: x.l})));
  ok(q.length === 5 && q.every(x => x.n === 4 && x.u === 4), '5 întrebări cu 4 variante distincte', q.map(x => [x.n, x.u]));
  ok(q.every(x => (x.l + ' ' + x.a) === x.t), 'răspunsul corect reface proverbul întreg');
  // joc complet: prima greșită apoi corecte
  const wrongIdx = await page.evaluate(() => (GS.g.qs[0].ans + 1) % 4);
  await page.click('#gG [data-gi="' + wrongIdx + '"]');
  ok(/Nu chiar/.test(await page.$eval('#gG', e => e.textContent)), 'răspuns greșit: se arată proverbul corect');
  ok(await page.$$eval('#gG .mb[disabled]', a => a.length) === 4, 'după alegere, variantele se blochează');
  ok(await page.evaluate(() => document.activeElement && document.activeElement.id) === 'gGn', 'focusul trece pe „Următoarea întrebare”');
  for (let i = 0; i < 5; i++) {
    if (i) { const a = await page.evaluate(() => GS.g.qs[GS.g.i].ans); await page.click('#gG [data-gi="' + a + '"]'); }
    await page.click('#gGn');
  }
  ok(/4 din 5/.test(await page.$eval('#gMsg', e => e.textContent)), 'scor final 4 din 5', await page.$eval('#gMsg', e => e.textContent));
  ok(/clasament|nicăieri/.test(await page.$eval('#gG', e => e.textContent)), 'mesaj: scor local, fără clasament');
  ok((await page.$eval('#tGok', e => e.textContent)).includes('✓'), 'fila marcată ca rezolvată azi');
  const stored = await page.evaluate(() => Object.keys(localStorage));
  ok(stored.every(k => /^zicala\.|^lang$|^fff/.test(k)), 'chei de stocare cu prefix', stored);
  ok(!JSON.stringify(await page.evaluate(() => localStorage.getItem('zicala.zg'))).includes('score'), 'scorul nu se salvează (doar marcajul „rezolvat”)');
  // altă rundă = alte întrebări
  const first = await page.evaluate(() => GS.g.qs.map(x => x.t).join('|'));
  await page.click('#gNew');
  ok(first !== await page.evaluate(() => GS.g.qs.map(x => x.t).join('|')), '„Altă rundă” aduce alte proverbe');
  // card
  await page.click('#bDraw');
  const prov = await page.$eval('#draw', e => e.textContent);
  await page.click('#bCard');
  ok(await page.$eval('#bCard', e => e.getAttribute('aria-expanded')) === 'true' && await page.$('#cardCv') !== null, 'cardul se generează');
  const dims = await page.$eval('#cardCv', c => [c.width, c.height]);
  ok(dims[0] === 1080 && dims[1] === 1350, 'canvas 1080×1350', dims);
  const px = await page.$eval('#cardCv', c => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let dark = 0; for (let i = 0; i < d.length; i += 4 * 97) if (d[i] < 120) dark++; return [d[0], d[1], d[2], dark]; });
  ok(px[0] === 250 && px[3] > 40, 'fundal hârtie și text desenat (pixeli închiși prezenți)', px);
  ok((await page.$eval('#cardCv', c => c.getAttribute('aria-label'))).includes(prov), 'etichetă accesibilă conține proverbul');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#cardDl')]);
  const f = await dl.path();
  const buf = fs.readFileSync(f);
  ok(dl.suggestedFilename() === 'zicala-card.png' && buf.slice(1, 4).toString() === 'PNG' && buf.length > 5000, 'descărcare PNG validă', [dl.suggestedFilename(), buf.length]);
  ok(/nu s-a trimis nimic/.test(await page.$eval('#cardMsg', e => e.textContent)), 'mesaj: nimic trimis');
  // a doua tragere reîmprospătează cardul
  await page.click('#bDraw');
  const prov2 = await page.$eval('#draw', e => e.textContent);
  ok(prov2 !== prov && (await page.$eval('#cardCv', c => c.getAttribute('aria-label'))).includes(prov2), 'cardul rămâne deschis și se actualizează la o nouă tragere');
  // limbă engleză: cardul include traducerea
  await page.selectOption('#lang', 'en'); await page.waitForTimeout(200);
  ok((await page.$eval('#cardDl', e => e.textContent)) === 'Download PNG', 'butoane traduse în engleză');
  ok(!!(await page.$eval('#tG', e => e.textContent)).match(/Guess/), 'fila tradusă în engleză');
  ok(!reqs.length && !errs.length, 'fără rețea și fără erori', {reqs, errs});
  await ctx.close();
}
for (const l of ['fr', 'it', 'es', 'pt', 'de', 'hu']) {
  const {ctx, page, errs} = await open(l);
  await page.selectOption('#lang', l); await page.click('#tG'); await page.waitForTimeout(100);
  const t = await page.$eval('#gG', e => e.textContent), d = await page.$eval('#gDesc', e => e.textContent);
  ok(!/Întrebarea|Ghicește/.test(t + d) && t.length > 20 && d.length > 20 && !errs.length, 'limba ' + l + ': joc tradus, fără erori', [t.slice(0, 40), errs]);
  await ctx.close();
}
await browser.close();
console.log(pass + ' ok, ' + fail + ' FAIL');
process.exit(fail ? 1 : 0);
