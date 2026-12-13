// ZICALA 2.3.5 — „Anteriorul” (istoric de extrageri), „Copiază lista”, Esc în căutare, paritate i18n.
// Rulare: node tests/istoric-lista.test.mjs   (Playwright + Chromium headless; PW_ROOT / CHROMIUM_PATH)
import {createRequire} from 'module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const APP = 'file://' + path.join(HERE, '..', 'index.html');
let pass = 0, fail = 0;
const ok = (c, n, i) => { if (c) { pass++; console.log('  ok   ' + n); } else { fail++; console.log('  FAIL ' + n + (i === undefined ? '' : ' ' + JSON.stringify(i).slice(0, 300))); } };
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || process.env.CHROME || undefined, args: ['--no-sandbox']});
const ctx = await browser.newContext({viewport: {width: 1100, height: 900}, locale: 'ro-RO'});
const reqs = [], errs = [];
await ctx.route(/^https?:/, r => { reqs.push(r.request().url()); r.abort(); });
await ctx.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
const page = await ctx.newPage();
page.on('pageerror', e => errs.push(e.message));
page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
await page.goto(APP); await page.waitForTimeout(400);
const draw = () => page.textContent('#draw');
ok(await page.locator('#bPrev').isDisabled(), 'Anteriorul e dezactivat la început');
await page.click('#bDraw'); const a = await draw();
ok(await page.locator('#bPrev').isDisabled(), 'după prima extragere nu există încă „anterior”');
await page.click('#bDraw'); const b = await draw();
ok(a !== b && !(await page.locator('#bPrev').isDisabled()), 'după a doua extragere „Anteriorul” e activ');
await page.click('#bPrev');
ok((await draw()) === a, 'Anteriorul readuce proverbul precedent');
ok(await page.locator('#bPrev').isDisabled(), 'istoric golit => buton dezactivat');
await page.click('#bDraw');
ok((await draw()) === b, 'după „Anteriorul”, următoarea extragere reia proverbul pus înapoi în sac');
await page.evaluate(() => document.activeElement.blur()); await page.keyboard.press('p');
ok((await draw()) === a, 'tasta P = Anteriorul');
// 60 de extrageri: istoricul e plafonat la 50
for (let i = 0; i < 60; i++) await page.click('#bDraw');
ok((await page.evaluate(() => hist.length)) === 50, 'istoric plafonat la 50');
// ștergerea unui proverb propriu îl scoate din istoric
await page.fill('#newT', 'Proverb propriu de test pentru istoric'); await page.click('#bAdd');
await page.evaluate(() => { cur = ALL.filter(p => p.c === MINE)[0]; hist.push(cur); cur = ALL[0]; paintPrev(); removeMine(ALL.filter(p => p.c === MINE)[0]); });
ok(!(await page.evaluate(() => hist.some(p => p.c === MINE))), 'proverb șters dispare din istoric');
// Copiază lista
await page.fill('#q', 'tacerea'); await page.waitForTimeout(300);
const n = await page.evaluate(() => view.length);
await page.click('#bCopyL');
ok(new RegExp(n + ' proverbe copiate').test(await page.textContent('#msg')) || /nu s-a putut|copiere/i.test(await page.textContent('#msg')), 'Copiază lista: mesaj cu numărul de proverbe (sau eroare de clipboard)', await page.textContent('#msg'));
const clip = await page.evaluate(() => navigator.clipboard.readText()).catch(() => null);
if (clip !== null) ok(clip.split('\n').length === n, 'clipboard conține câte o linie per proverb');
// Esc golește căutarea
await page.focus('#q'); await page.keyboard.press('Escape'); await page.waitForTimeout(300);
ok((await page.inputValue('#q')) === '' && (await page.evaluate(() => view.length)) === (await page.evaluate(() => ALL.length)), 'Esc golește căutarea și reafișează lista');
// i18n: cheile noi există în toate cele 8 limbi
const par = await page.evaluate(() => ['en','ro','fr','it','es','pt','de','hu'].map(l => ['bPrev','copyList','listCopied'].every(k => I18N[l] && typeof I18N[l][k] === 'string' && I18N[l][k]) && /<kbd>P<\/kbd>/.test(I18N[l].kb)));
ok(par.every(Boolean), 'paritate i18n: 8 limbi × (bPrev, copyList, listCopied, kb cu P)', par);
for (const l of ['en', 'de']) { await page.evaluate(x => applyLang(x, false), l); ok((await page.textContent('#bPrev')) === (l === 'en' ? 'Previous' : 'Zurück'), 'etichetă tradusă: ' + l); }
ok(!errs.length && !reqs.length, '0 erori JS/CSP, 0 cereri de rețea', {errs, reqs});
await browser.close();
console.log(`\n${pass} reușite, ${fail} eșuate`); process.exit(fail ? 1 : 0);
