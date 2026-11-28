/**
 * Real mouse events against the built site: a short click opens a card and
 * does not pan, UI clicks do not pan, the cast list scrolls without zooming,
 * and a real drag pans the map.
 */
import puppeteer from 'puppeteer-core';

const base = process.env.SHOT_URL || 'http://127.0.0.1:4173/';
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu'],
});
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text());
});

function assert(cond, message) {
  if (!cond) throw new Error(message);
}

await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto(base, { waitUntil: 'networkidle0', timeout: 30000 });
await page.waitForFunction(() => document.body.dataset.ready === '1' && window.__xtaleHits?.length > 10, { timeout: 15000 });
await new Promise((resolve) => setTimeout(resolve, 500));

const status = await page.$eval('#status', (el) => el.textContent || '');
assert(/LIVE|SNAPSHOT/.test(status), `expected a freshness label, got ${status}`);
const bannerHidden = await page.$eval('#sample-banner', (el) => el.hasAttribute('hidden'));
assert(bannerHidden, 'a real X snapshot should not wear the sample banner');

const mapBox = await page.$eval('#map', (el) => {
  const rect = el.getBoundingClientRect();
  return { x: rect.x, y: rect.y };
});

async function camera() {
  return page.$eval('#map', (el) => ({
    cx: Number(el.dataset.cx),
    cy: Number(el.dataset.cy),
    s: Number(el.dataset.cs),
  }));
}

async function hits() {
  return page.evaluate(() => window.__xtaleHits ?? []);
}

function onScreen(hit) {
  const x = mapBox.x + hit.x;
  const y = mapBox.y + hit.y;
  return x > 40 && y > 150 && x < 1100 && y < 820;
}

const beforeClick = await camera();
const target = await page.evaluate(() => {
  const map = document.querySelector('#map').getBoundingClientRect();
  const list = window.__xtaleHits ?? [];
  for (const hit of list) {
    const x = map.x + hit.x;
    const y = map.y + hit.y;
    if (y < 160 || y > 800 || x < 80 || x > 1080) continue;
    const el = document.elementFromPoint(x, y);
    const figure = el?.closest?.('.figure');
    if (figure?.dataset.id === hit.id) return hit;
  }
  return null;
});
assert(target, 'no on-screen correspondent to click');
await page.mouse.move(mapBox.x + target.x, mapBox.y + target.y);
await page.mouse.down();
await page.mouse.move(mapBox.x + target.x + 3, mapBox.y + target.y + 2, { steps: 2 });
await page.mouse.up();
await new Promise((resolve) => setTimeout(resolve, 250));
const card = await page.$eval('#card', (el) => ({
  hidden: el.hasAttribute('hidden'),
  name: document.querySelector('#card-name')?.textContent ?? '',
}));
assert(!card.hidden, 'story card stayed closed after a character click');
assert(card.name === target.name, `card opened ${card.name}, expected ${target.name}`);
const afterClick = await camera();
assert(Math.abs(afterClick.cx - beforeClick.cx) < 1, `character click panned the map (${beforeClick.cx} -> ${afterClick.cx})`);

const chronicleButton = await page.$('#btn-chronicle');
const buttonBox = await chronicleButton.boundingBox();
assert(buttonBox, 'chronicle button has no box');
const camBeforeUi = await camera();
await page.mouse.click(buttonBox.x + buttonBox.width / 2, buttonBox.y + buttonBox.height / 2);
await new Promise((resolve) => setTimeout(resolve, 200));
const chronicleOpen = await page.$eval('#chronicle', (el) => !el.hasAttribute('hidden'));
assert(chronicleOpen, 'chronicle button did not open the panel');
const camAfterUi = await camera();
assert(Math.abs(camAfterUi.cx - camBeforeUi.cx) < 0.2, 'clicking Chronicle panned the map');
assert(!(await page.$eval('#card', (el) => el.hasAttribute('hidden'))), 'opening the chronicle closed the card');

await page.mouse.click(buttonBox.x + buttonBox.width / 2, buttonBox.y + buttonBox.height / 2);
await new Promise((resolve) => setTimeout(resolve, 150));
const toggledClosed = await page.$eval('#chronicle', (el) => el.hasAttribute('hidden'));
assert(toggledClosed, 'second click on Chronicle did not close it');
const camAfterToggle = await camera();
assert(Math.abs(camAfterToggle.cx - camAfterUi.cx) < 0.2, 'closing Chronicle panned the map');
await page.mouse.click(buttonBox.x + buttonBox.width / 2, buttonBox.y + buttonBox.height / 2);
await new Promise((resolve) => setTimeout(resolve, 150));

const castTab = await page.$('#tab-cast');
const castBox = await castTab.boundingBox();
assert(castBox, 'cast tab has no box');
await page.mouse.click(castBox.x + castBox.width / 2, castBox.y + castBox.height / 2);
await new Promise((resolve) => setTimeout(resolve, 150));
const row = await page.$('#cast-list button.row');
const rowBox = await row.boundingBox();
assert(rowBox, 'cast row has no box');
const rowName = await page.$eval('#cast-list button.row b', (el) => el.textContent.trim());
await page.mouse.click(rowBox.x + rowBox.width / 2, rowBox.y + 30);
await new Promise((resolve) => setTimeout(resolve, 200));
const fromList = await page.$eval('#card-name', (el) => el.textContent);
assert(fromList === rowName, `cast click opened ${fromList}, expected ${rowName}`);

const scrollBefore = await page.$eval('#cast-list', (el) => el.scrollTop);
const listBox = await page.$eval('#cast-list', (el) => {
  const rect = el.getBoundingClientRect();
  return { x: rect.x + rect.width / 2, y: rect.y + Math.min(120, rect.height / 2) };
});
const camBeforeWheel = await camera();
await page.mouse.move(listBox.x, listBox.y);
await page.mouse.wheel({ deltaY: 480 });
await new Promise((resolve) => setTimeout(resolve, 150));
const scrollAfter = await page.$eval('#cast-list', (el) => el.scrollTop);
const camAfterWheel = await camera();
assert(scrollAfter > scrollBefore + 40, `panel did not scroll (${scrollBefore} -> ${scrollAfter})`);
assert(Math.abs(camAfterWheel.s - camBeforeWheel.s) < 0.01, 'wheel over the cast zoomed the map');

const closeBox = await (await page.$('#chronicle-close')).boundingBox();
assert(closeBox, 'chronicle close has no box');
await page.mouse.click(closeBox.x + closeBox.width / 2, closeBox.y + closeBox.height / 2);
await new Promise((resolve) => setTimeout(resolve, 120));
const closedPanel = await page.$eval('#chronicle', (el) => el.hasAttribute('hidden'));
assert(closedPanel, 'the chronicle close button did not close it');

const camBeforeDrag = await camera();
const dragPoint = await page.evaluate(() => {
  const canvas = document.querySelector('#map');
  for (let y = 500; y < 840; y += 28) {
    for (let x = 500; x < 1180; x += 28) {
      if (document.elementFromPoint(x, y) === canvas) return { x, y };
    }
  }
  return null;
});
assert(dragPoint, 'no empty ocean to drag');
const dragX = dragPoint.x;
const dragY = dragPoint.y;
await page.mouse.move(dragX, dragY);
await page.mouse.down();
await page.mouse.move(dragX + 90, dragY + 16, { steps: 8 });
await page.mouse.up();
await new Promise((resolve) => setTimeout(resolve, 120));
const camAfterDrag = await camera();
assert(Math.abs(camAfterDrag.cx - camBeforeDrag.cx) > 5, 'dragging the map did not pan');
const stillOpen = await page.$eval('#card', (el) => !el.hasAttribute('hidden'));
assert(stillOpen, 'a map drag closed the story card');

const empty = await page.evaluate(() => {
  const canvas = document.querySelector('#map');
  for (let y = 220; y < 820; y += 20) {
    for (let x = 480; x < 1200; x += 20) {
      if (document.elementFromPoint(x, y) === canvas) return { x, y };
    }
  }
  return null;
});
assert(empty, 'could not find empty map for a closing click');
await page.mouse.click(empty.x, empty.y);
await new Promise((resolve) => setTimeout(resolve, 150));
const closedByEmpty = await page.$eval('#card', (el) => el.hasAttribute('hidden'));
assert(closedByEmpty, 'a click on empty map did not close the card');

const again = (await hits()).find(onScreen);
assert(again, 'no character left to reopen');
await page.mouse.click(mapBox.x + again.x, mapBox.y + again.y);
await new Promise((resolve) => setTimeout(resolve, 250));
const reopened = await page.$eval('#card', (el) => ({
  hidden: el.hasAttribute('hidden'),
  name: document.querySelector('#card-name')?.textContent ?? '',
}));
assert(!reopened.hidden && reopened.name === again.name, `reopen failed: ${JSON.stringify(reopened)}`);

if (errors.length) throw new Error(errors.join('\n'));
console.log(`test-input: ok (clicked ${again.name})`);
await browser.close();
