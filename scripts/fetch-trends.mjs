/**
 * Pull regional trends from X API v2 and write public/data/tales.json.
 *
 *   GET https://api.x.com/2/trends/by/woeid/{woeid}?max_trends=20&trend.fields=trend_name,tweet_count
 *
 * Optionally, for the top trends of each region, recent search grabs one or
 * two short public posts. That pass is budget-capped and skipped on error:
 *
 *   GET /2/tweets/search/recent?query=<trend> -is:retweet lang:<lang>&max_results=10&tweet.fields=public_metrics,lang
 *
 * The bearer token is read from X_BEARER_TOKEN and never written to disk.
 * With no token the process exits 0 and leaves the existing file alone,
 * so a GitHub Actions run without the secret stays green.
 *
 * tweet_count is null when X omits it (the count is only returned at or
 * above about 1,000 posts in 24 hours).
 *
 * Set TALES_SAMPLES=0 to skip recent search. TALES_SEARCH_BUDGET caps how
 * many search calls run in one pass (default 24).
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const API_BASE = (process.env.X_API_BASE || 'https://api.x.com').replace(/\/$/, '');
const OUT_PATH = resolve(process.env.TRENDS_OUT || resolve(ROOT, 'public/data/tales.json'));
const DELAY_MS = Number(process.env.TRENDS_DELAY_MS ?? 400);
const SIGNALS_PATH = resolve(process.env.WOEID_FILE || resolve(ROOT, 'src/data/signals.json'));
const SAMPLES_ON = (process.env.TALES_SAMPLES ?? '1') !== '0';
const SEARCH_BUDGET = Math.max(0, Number(process.env.TALES_SEARCH_BUDGET ?? 24));

export function trendSearchUrl(name) {
  return `https://x.com/search?q=${encodeURIComponent(name)}&src=typed_query&f=live`;
}

/** Map one X API v2 trends payload into the file shape. Missing counts stay null. */
export function parseTrendPayload(body) {
  const rows = Array.isArray(body?.data) ? body.data : [];
  const trends = [];
  for (const row of rows) {
    const name = String(row?.trend_name ?? row?.name ?? '').trim();
    if (!name) continue;
    const count = row?.tweet_count;
    trends.push({
      name,
      tweet_count: typeof count === 'number' && Number.isFinite(count) ? count : null,
      url: trendSearchUrl(name),
    });
  }
  return trends;
}

/** Keep one or two short posts. URLs inside the text are stripped. */
export function parseSamplePayload(body) {
  const rows = Array.isArray(body?.data) ? body.data : [];
  const cleaned = [];
  for (const row of rows) {
    const id = String(row?.id ?? '').trim();
    if (!id) continue;
    const text = String(row?.text ?? '')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (text.length < 12 || text.length > 200) continue;
    cleaned.push({
      text: text.slice(0, 140),
      url: `https://x.com/i/web/status/${id}`,
      lang: typeof row?.lang === 'string' ? row.lang : '',
    });
  }
  cleaned.sort((a, b) => a.text.length - b.text.length);
  return cleaned.slice(0, 2);
}

export function loadSignals() {
  const list = JSON.parse(readFileSync(SIGNALS_PATH, 'utf8'));
  if (!Array.isArray(list) || list.length === 0) {
    throw new Error(`No WOEIDs in ${SIGNALS_PATH}`);
  }
  return list;
}

function sleep(ms) {
  return new Promise((resolveSleep) => setTimeout(resolveSleep, ms));
}

async function authorized(url, token, fetchImpl) {
  let response = await fetchImpl(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (response.status === 429) {
    const retryAfter = Number(response.headers.get('retry-after') || 2);
    await sleep(Math.min(Math.max(retryAfter, 1), 30) * 1000);
    response = await fetchImpl(url, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }
  return response;
}

export async function fetchWoeid(woeid, token, fetchImpl = fetch) {
  const url = `${API_BASE}/2/trends/by/woeid/${woeid}?max_trends=20&trend.fields=${encodeURIComponent('trend_name,tweet_count')}`;
  const response = await authorized(url, token, fetchImpl);
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(`HTTP ${response.status} for WOEID ${woeid}${detail ? `: ${detail.slice(0, 180)}` : ''}`);
  }
  const body = await response.json();
  return {
    trends: parseTrendPayload(body),
    countryCode: body?.meta?.location?.country_code ?? '',
  };
}

export async function fetchSamples(trendName, lang, token, fetchImpl = fetch) {
  const query = `${trendName} -is:retweet lang:${lang || 'en'}`.slice(0, 240);
  const url = `${API_BASE}/2/tweets/search/recent?query=${encodeURIComponent(query)}&max_results=10&tweet.fields=${encodeURIComponent('public_metrics,lang')}`;
  const response = await authorized(url, token, fetchImpl);
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(`search HTTP ${response.status}${detail ? `: ${detail.slice(0, 140)}` : ''}`);
  }
  const body = await response.json();
  return parseSamplePayload(body);
}

function readExisting() {
  if (!existsSync(OUT_PATH)) return null;
  try {
    return JSON.parse(readFileSync(OUT_PATH, 'utf8'));
  } catch {
    return null;
  }
}

export async function runFetch({
  token,
  signals,
  fetchImpl = fetch,
  delayMs = DELAY_MS,
  samples = SAMPLES_ON,
  searchBudget = SEARCH_BUDGET,
  log = console.log,
}) {
  const previous = readExisting();
  const regions = {};
  if (previous?.regions && typeof previous.regions === 'object') {
    for (const [id, region] of Object.entries(previous.regions)) regions[id] = region;
  }

  let ok = 0;
  let failed = 0;
  let budget = samples ? searchBudget : 0;
  let calls = 0;

  async function pause() {
    if (calls > 0 && delayMs > 0) await sleep(delayMs);
    calls += 1;
  }

  for (const signal of signals) {
    await pause();
    try {
      const result = await fetchWoeid(signal.woeid, token, fetchImpl);
      const trends = result.trends;
      regions[signal.id] = {
        woeid: signal.woeid,
        name: signal.name,
        lang: signal.lang || 'en',
        country_code: result.countryCode || '',
        trends,
      };
      ok += 1;
      log(`ok ${signal.id} (${signal.woeid}) ${trends.length} trends`);

      const top = trends.slice(0, 3);
      for (const trend of top) {
        if (budget <= 0) break;
        await pause();
        budget -= 1;
        try {
          const found = await fetchSamples(trend.name, signal.lang || 'en', token, fetchImpl);
          if (found.length) trend.samples = found;
          log(`samples ${signal.id} “${trend.name}” ${found.length}`);
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          log(`samples skipped ${signal.id} “${trend.name}”: ${message}`);
        }
      }
    } catch (error) {
      failed += 1;
      const message = error instanceof Error ? error.message : String(error);
      log(`error ${signal.id} (${signal.woeid}): ${message}`);
      const prior = regions[signal.id];
      regions[signal.id] = {
        woeid: signal.woeid,
        name: signal.name,
        lang: signal.lang || prior?.lang || 'en',
        country_code: prior?.country_code ?? '',
        trends: Array.isArray(prior?.trends) ? prior.trends : [],
        error: message,
      };
    }
  }

  if (ok === 0) {
    throw new Error(`Every region failed (${failed}). tales.json was not modified.`);
  }

  const payload = {
    generated_at: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'),
    source: 'x-api-v2',
    regions,
  };
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, `${JSON.stringify(payload, null, 2)}\n`);
  log(`wrote ${OUT_PATH} (${ok} ok, ${failed} failed, search budget left ${budget})`);
  return payload;
}

async function main() {
  const token = process.env.X_BEARER_TOKEN?.trim();
  if (!token) {
    console.log('X_BEARER_TOKEN not set; skipping trend fetch.');
    return;
  }
  const signals = loadSignals();
  await runFetch({ token, signals });
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : '';
if (invokedPath && invokedPath === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  });
}
