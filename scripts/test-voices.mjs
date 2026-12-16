/**
 * Character voices, talk-back, storybook, collection, and card scroll
 * against the production build. Desktop and a phone-sized viewport.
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

function assert(cond, message) {
  if (!cond) throw new Error(message);
}

async function camera() {
  return page.$eval('#map', (el) => ({
    cx: Number(el.dataset.cx),
    cy: Number(el.dataset.cy),
    s: Number(el.dataset.cs),
  }));
}

await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto(base, { waitUntil: 'networkidle0', timeout: 30000 });
await page.waitForFunction(() => document.body.dataset.ready === '1' && window.__xtaleHits?.length > 10, { timeout: 15000 });
await new Promise((resolve) => setTimeout(resolve, 400));
await page.screenshot({ path: `${out}/xtale-voices-world.png` });

const status = await page.$eval('#status', (el) => el.textContent || '');
assert(/LIVE/.test(status), `a snapshot from this hour should read LIVE, got ${status}`);

await page.click('.sprite-btn[data-id="puss-in-boots"]');
await page.waitForFunction(() => document.querySelector('#card-name')?.textContent === 'Puss in Boots');
const dispatch = await page.$eval('#card-dispatch', (el) => el.textContent || '');
const franceTrends = await page.evaluate(async () => {
  const data = await (await fetch('./data/tales.json')).json();
  return (data.regions.france?.trends ?? []).map((trend) => trend.name);
});
assert(franceTrends.length > 0, 'france has no real trends in the snapshot');
const named = franceTrends.filter((name) => dispatch.includes(name));
assert(named.length > 0, `Puss did not name a real France trend. Dispatch: ${dispatch.slice(0, 240)}`);
assert(/Marquis|ogre|boots/i.test(dispatch), `Puss lost his own tale. Dispatch: ${dispatch.slice(0, 240)}`);
const prompts = await page.$$eval('#card-talk button', (nodes) => nodes.map((node) => node.textContent));
assert(prompts.length === 3, `expected 3 questions, got ${prompts.join(' | ')}`);
await page.screenshot({ path: `${out}/xtale-voices-card.png` });

await page.click('#card-talk button');
await new Promise((resolve) => setTimeout(resolve, 80));
const reply = await page.$eval('#card-reply', (el) => el.textContent || '');
assert(reply.length > 20, 'talk-back reply was empty');
assert(franceTrends.some((name) => reply.includes(name)), `reply invented or dropped the trend: ${reply}`);
await page.screenshot({ path: `${out}/xtale-voices-reply.png` });

const beforeScroll = await page.$eval('#card-body', (el) => el.scrollTop);
const box = await page.$eval('#card-body', (el) => {
  const rect = el.getBoundingClientRect();
  return { x: rect.x + rect.width / 2, y: rect.y + 80 };
});
const camBefore = await camera();
await page.mouse.move(box.x, box.y);
await page.mouse.wheel({ deltaY: 700 });
await new Promise((resolve) => setTimeout(resolve, 150));
const afterScroll = await page.$eval('#card-body', (el) => el.scrollTop);
const camAfter = await camera();
assert(afterScroll > beforeScroll + 40, `card did not scroll (${beforeScroll} -> ${afterScroll})`);
assert(Math.abs(camAfter.s - camBefore.s) < 0.01, 'wheel over the card zoomed the map');
await page.screenshot({ path: `${out}/xtale-voices-scrolled.png` });

await page.click('#card-keep');
const kept = await page.evaluate(() => JSON.parse(localStorage.getItem('xtale-kept') || '[]'));
assert(kept.includes('puss-in-boots'), `keep did not persist: ${JSON.stringify(kept)}`);
const keptMark = await page.$eval('.sprite-btn[data-id="puss-in-boots"]', (el) => el.classList.contains('is-kept'));
assert(keptMark, 'kept character lost the map mark');

await page.click('#card-share');
await page.waitForFunction(() => location.hash.startsWith('#dispatch/puss-in-boots/'));
await page.goto(`${base}${await page.evaluate(() => location.hash)}`, { waitUntil: 'networkidle0' });
await page.waitForFunction(() => document.querySelector('#card-name')?.textContent === 'Puss in Boots');

await page.click('#card-story');
await page.waitForSelector('#story:not([hidden])');
const tale = await page.$eval('#story-body', (el) => el.textContent || '');
assert(/Once|storybook|Gather close/.test(tale), `storybook opener missing: ${tale.slice(0, 180)}`);
const everyTrend = await page.evaluate(async () => {
  const data = await (await fetch('./data/tales.json')).json();
  return Object.values(data.regions).flatMap((region) => (region.trends ?? []).map((trend) => trend.name));
});
assert(everyTrend.some((name) => name.length > 2 && tale.includes(name)), `storybook dropped real trend names: ${tale.slice(0, 280)}`);
assert(/stopped before it could invent|blew on the ink|That was the moral/.test(tale), `storybook close is unexpected: ${tale.slice(-180)}`);
await page.screenshot({ path: `${out}/xtale-voices-story.png` });
const storyBox = await page.$eval('#story-body', (el) => {
  const rect = el.getBoundingClientRect();
  return { x: rect.x + 40, y: rect.y + 40, top: el.scrollTop };
});
const camStory = await camera();
await page.mouse.move(storyBox.x, storyBox.y);
await page.mouse.wheel({ deltaY: 400 });
await new Promise((resolve) => setTimeout(resolve, 120));
const camStoryAfter = await camera();
assert(Math.abs(camStoryAfter.s - camStory.s) < 0.01, 'wheel over the storybook zoomed the map');
await page.click('#story-close');

await page.click('#chronicle-close').catch(() => {});
await page.click('#btn-chronicle');
await page.waitForSelector('#chronicle-list .narrator');
const narrator = await page.$eval('#chronicle-list .narrator', (el) => el.textContent || '');
assert(/chronicle|narrator|page|margin|book/i.test(narrator), `narrator voice missing: ${narrator}`);
await page.screenshot({ path: `${out}/xtale-voices-chronicle.png` });
await page.click('#chronicle-close');

await page.click('.sprite-btn[data-id="monkey-king"]');
await page.waitForFunction(() => document.querySelector('#card-name')?.textContent === 'The Monkey King');
const quiet = await page.$eval('#card-dispatch', (el) => el.textContent || '');
assert(/invent|dull|staff|cloud-message|quiet/i.test(quiet), `quiet China lost its charm: ${quiet}`);
assert(!franceTrends.some((name) => quiet.includes(name)), 'quiet region borrowed another country’s trend');
const talkCount = await page.$$eval('#card-talk button', (nodes) => nodes.length);
assert(talkCount === 0, 'quiet region offered questions about news it does not have');

await page.$eval('.sprite-btn[data-id="hlakanyana"]', (el) => el.click());
await page.waitForFunction(() => document.querySelector('#card-name')?.textContent === 'Hlakanyana');
const southLinks = await page.$$eval('#card-dispatch a', (nodes) => nodes.map((node) => node.textContent));
assert(southLinks.filter((name) => name === 'South Africa').length === 1, `South Africa was not de-duplicated: ${southLinks.join(' | ')}`);
await page.click('#card-talk button');
const southReply = await page.$eval('#card-reply', (el) => el.textContent || '');
assert(southReply.length > 12, 'Hlakanyana did not answer');
assert(!/\bfuck|\bshit|\bbitch/i.test(southReply), 'an answer repeated a blocked word');

await page.$eval('.sprite-btn[data-id="momotaro"]', (el) => el.click());
await page.waitForFunction(() => document.querySelector('#card-name')?.textContent === 'Momotarō');
const japanText = await page.$eval('#card-dispatch', (el) => el.textContent || '');
assert(/\p{Script=Hiragana}|\p{Script=Katakana}|\p{Script=Han}/u.test(japanText), `Japan’s dispatch dropped the script: ${japanText.slice(0, 180)}`);
await page.screenshot({ path: `${out}/xtale-voices-japan.png` });

await page.$eval('.sprite-btn[data-id="heungbu"]', (el) => el.click());
await page.waitForFunction(() => document.querySelector('#card-name')?.textContent === 'Heungbu');
const koreaText = await page.$eval('#card-dispatch', (el) => el.textContent || '');
assert(/\p{Script=Hangul}/u.test(koreaText), `Korea’s dispatch dropped Hangul: ${koreaText.slice(0, 180)}`);
await page.click('#card-talk button');
const koreaReply = await page.$eval('#card-reply', (el) => el.textContent || '');
assert(/\p{Script=Hangul}/u.test(koreaReply), `Heungbu’s answer dropped Hangul: ${koreaReply}`);

const phone = await browser.newPage();
phone.on('pageerror', (error) => errors.push(`phone pageerror: ${error.message}`));
await phone.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await phone.goto(base, { waitUntil: 'networkidle0', timeout: 30000 });
await phone.waitForFunction(() => document.body.dataset.ready === '1', { timeout: 15000 });
await phone.$eval('.sprite-btn[data-id="anansi"]', (el) => el.click());
await phone.waitForFunction(() => (document.querySelector('#card-name')?.textContent || '').includes('Anansi'));
const phoneDispatch = await phone.$eval('#card-dispatch', (el) => el.textContent || '');
const ghanaTrends = await phone.evaluate(async () => {
  const data = await (await fetch('./data/tales.json')).json();
  return (data.regions.ghana?.trends ?? []).map((trend) => trend.name);
});
assert(ghanaTrends.some((name) => phoneDispatch.includes(name)), `Anansi dropped Ghana’s real trends: ${phoneDispatch.slice(0, 180)}`);
const phoneBefore = await phone.$eval('#card-body', (el) => el.scrollTop);
const phoneCam = await phone.$eval('#map', (el) => Number(el.dataset.cs));
const session = await phone.createCDPSession();
const phoneBox = await phone.$eval('#card-body', (el) => {
  const rect = el.getBoundingClientRect();
  return { x: rect.x + rect.width / 2, y: rect.y + 420 };
});
await session.send('Input.dispatchTouchEvent', {
  type: 'touchStart',
  touchPoints: [{ x: phoneBox.x, y: phoneBox.y }],
});
for (let step = 1; step <= 8; step += 1) {
  await session.send('Input.dispatchTouchEvent', {
    type: 'touchMove',
    touchPoints: [{ x: phoneBox.x, y: phoneBox.y - step * 40 }],
  });
}
await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
await new Promise((resolve) => setTimeout(resolve, 200));
const phoneAfter = await phone.$eval('#card-body', (el) => el.scrollTop);
const phoneCamAfter = await phone.$eval('#map', (el) => Number(el.dataset.cs));
assert(phoneAfter > phoneBefore + 20, `phone card did not scroll (${phoneBefore} -> ${phoneAfter})`);
assert(Math.abs(phoneCamAfter - phoneCam) < 0.02, 'phone touch on the card zoomed the map');
await phone.screenshot({ path: `${out}/xtale-voices-phone.png` });
await phone.close();

if (errors.length) throw new Error(errors.join('\n'));
console.log('test-voices: ok');
await browser.close();
