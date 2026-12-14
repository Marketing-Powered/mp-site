import { randomUUID } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { api, importTask, reimageTask } from './studio-ship.mjs';

const manifestPath = 'scripts/studio-release.json';
const markerPath = 'public/studio-release.txt';
const site = 'https://marketingpowered.ai';
const idPattern = /^[a-f0-9-]{36}$/;
const routePattern = /^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)+$/;
const batch = `github-${process.env.GITHUB_RUN_ID}-${process.env.GITHUB_RUN_ATTEMPT}`;

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

async function prepare() {
  const limit = Number(process.env.STUDIO_PAGE_LIMIT || 1);
  if (!Number.isInteger(limit) || limit < 1 || limit > 30) throw new Error('Choose between 1 and 30 pages.');
  if (git('status', '--porcelain')) throw new Error('Preparing a batch requires a fresh checkout.');
  const queue = await api('/api/ship/queue');
  const refresh = process.env.STUDIO_BUILD_MODE === 'refresh';
  if (queue.building.length || (!refresh && !queue.ready)) {
    console.log(`No new build prepared. Ready: ${queue.ready}. Current claims: ${queue.building.length}.`);
    return;
  }
  let items = queue.items;
  let selected = queue.items.filter((item) => item.approved).slice(0, limit).map((item) => item.id);
  if (refresh) {
    const cutoff = Date.parse(process.env.STUDIO_REFRESH_BEFORE);
    if (!Number.isFinite(cutoff) || cutoff > Date.now()) throw new Error('Enter the UTC approval timestamp for these existing-page holds.');
    items = queue.held.filter((item) => item.approved && item.held.startsWith('A live page already exists at ') && Date.parse(item.arrived_at) <= cutoff);
    if (items.length !== limit) throw new Error(`Expected exactly ${limit} approved refreshes, found ${items.length} existing-page holds at that cutoff.`);
    selected = items.map((item) => item.id);
  }
  const byId = new Map(items.map((item) => [item.id, item]));
  if (!selected.length) {
    console.log('No human-approved pages are ready for a public build.');
    return;
  }
  if (selected.some((id) => !idPattern.test(id) || !byId.has(id))) throw new Error('The ready queue did not return a usable batch.');
  const { claimed } = refresh
    ? await api('/api/ship/claim-refresh', 'POST', { pages: items.map(({ id, path }) => ({ id, path })), batch })
    : await api('/api/ship/claim', 'POST', { ids: selected, batch });
  const paths = new Set();
  const pages = [];
  for (const id of claimed) {
    if (!selected.includes(id)) throw new Error('The claim returned an unexpected task.');
    try {
      const item = byId.get(id);
      const candidate = `${String(item.path).replace(/\/+$/, '')}/`;
      if (!routePattern.test(candidate) || paths.has(candidate)) throw new Error('This batch already has this path, or the path is invalid.');
      const page = await (item.work === 'graphics_only' ? reimageTask(id) : importTask(id));
      const route = `${page.route}/`;
      if (route !== candidate) throw new Error('The card target changed during preparation.');
      if (!git('status', '--porcelain')) throw new Error('The build produced no site changes. Check whether this card has already shipped.');
      git('add', '--all');
      git('commit', '-m', `Prepare Studio page ${route}`);
      paths.add(route);
      pages.push({ id, route, warnings: page.warnings || [], hub: page.hub || null, work: item.work || 'page' });
    } catch (error) {
      // This runs in a fresh Actions checkout. Preserve the commits already prepared for other cards.
      git('restore', '--source=HEAD', '--staged', '--worktree', '.');
      git('clean', '-fd');
      console.error(`One page could not be prepared: ${error.message}`);
      await api(`/api/ship/${id}/failed`, 'POST', { reason: error.message });
    }
  }
  if (!pages.length) return;
  const release = randomUUID();
  writeFileSync(markerPath, `${release}\n`);
  writeFileSync(manifestPath, `${JSON.stringify({ release, batch, pages }, null, 2)}\n`);
  git('add', manifestPath, markerPath);
  git('commit', '-m', `Track Studio release ${release}`);
}

async function report() {
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  const commit = git('rev-parse', 'HEAD');
  if (!idPattern.test(manifest.release) || !manifest.pages?.length) throw new Error('The website checkout has no verifiable Studio release.');
  const deadline = Date.now() + (process.env.GITHUB_EVENT_NAME === 'push' ? 6 * 60_000 : 0);
  for (;;) {
    const marker = await fetch(`${site}/studio-release.txt?release=${manifest.release}`, {
      cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(15_000),
    }).then(async (response) => response.ok && (await response.text()).trim() === manifest.release).catch(() => false);
    if (marker) break;
    if (Date.now() >= deadline) throw new Error('This Studio release is not live on the production domain yet.');
    await delay(10_000);
  }
  let done = 0;
  for (const { id, route } of manifest.pages) {
    if (!idPattern.test(id) || !routePattern.test(route)) throw new Error('Invalid release manifest entry.');
    const url = `${site}${route}`;
    const page = await fetch(url, { cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(15000) });
    if (!page.ok || !page.headers.get('content-type')?.includes('text/html')) throw new Error(`${route} did not return live HTML.`);
    const html = await page.text();
    if (!html.includes(`<link rel="canonical" href="${url}"`) || !/<h1\b/.test(html)) throw new Error(`${route} is missing the expected canonical URL or headline.`);
    await api(`/api/ship/${id}/done`, 'POST', { commit, url, notes: `Production release ${manifest.release}` });
    done++;
  }
  console.log(`Verified and reported ${done} live page(s).`);
}

async function failed() {
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  if (manifest.batch !== batch) return;
  if (git('ls-remote', '--heads', 'origin', `refs/heads/studio-ship/${process.env.GITHUB_RUN_ID}`)) return;
  const queue = await api('/api/ship/queue');
  const owned = new Set(queue.building.filter((page) => page.batch === batch).map((page) => page.id));
  for (const { id } of manifest.pages) {
    if (idPattern.test(id) && owned.has(id)) await api(`/api/ship/${id}/failed`, 'POST', {
      reason: `Site review checks failed in GitHub Actions run ${process.env.GITHUB_RUN_ID}. No page was published.`,
    });
  }
}

if (process.argv[2] === 'prepare') await prepare();
else if (process.argv[2] === 'report') await report();
else if (process.argv[2] === 'failed') await failed();
else throw new Error('Use studio-build.mjs prepare, report, or failed.');
