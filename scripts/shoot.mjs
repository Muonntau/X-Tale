/**
 * Screenshots of the production build: world map, Europe, a story card,
 * the chronicle, the cast, and a phone-width view.
 */
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';

const base = process.env.SHOT_URL || 'http://127.0.0.1:4173/';
const out = '/opt/cursor/artifacts';
mkdirSync(out, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
});
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
});

await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto(base, { waitUntil: 'networkidle0', timeout: 30000 });
await page.waitForFunction(() => document.body.dataset.ready === '1' && window.__xtaleHits?.length > 10, { timeout: 15000 });
await new Promise((resolve) => setTimeout(resolve, 700));
await page.screenshot({ path: `${out}/xtale-world.png` });

await page.click('#btn-chronicle');
await new Promise((resolve) => setTimeout(resolve, 250));
await page.screenshot({ path: `${out}/xtale-chronicle.png` });
await page.click('#tab-cast');
await new Promise((resolve) => setTimeout(resolve, 250));
await page.screenshot({ path: `${out}/xtale-cast.png` });
await page.click('#chronicle-close');

const rapunzel = await page.evaluate(() => {
  const hit = (window.__xtaleHits ?? []).find((item) => item.id === 'rapunzel');
  return hit ?? null;
});
if (!rapunzel) throw new Error('Rapunzel is not on the map');
const mapBox = await page.$eval('#map', (el) => {
  const rect = el.getBoundingClientRect();
  return { x: rect.x, y: rect.y };
});
await page.mouse.click(mapBox.x + rapunzel.x, mapBox.y + rapunzel.y);
await page.waitForFunction(() => document.querySelector('#card-name')?.textContent === 'Rapunzel', { timeout: 4000 });
await new Promise((resolve) => setTimeout(resolve, 200));
await page.screenshot({ path: `${out}/xtale-card.png` });
await page.click('#card-focus');
await new Promise((resolve) => setTimeout(resolve, 400));
await page.screenshot({ path: `${out}/xtale-europe.png` });

await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
await new Promise((resolve) => setTimeout(resolve, 400));
await page.screenshot({ path: `${out}/xtale-phone.png` });

if (errors.length) {
  console.error(errors.join('\n'));
  throw new Error('console errors during screenshots');
}
console.log('shoot: ok');
await browser.close();
