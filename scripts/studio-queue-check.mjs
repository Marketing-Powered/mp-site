const api = 'https://maios.marketingpowered.ai/api/studio/api/ship';
const audience = 'https://maios.marketingpowered.ai/site-builder';

async function identity() {
  const { ACTIONS_ID_TOKEN_REQUEST_URL: url, ACTIONS_ID_TOKEN_REQUEST_TOKEN: requestToken } = process.env;
  if (!url || !requestToken) throw new Error('Run from the site repository’s Studio builder workflow.');
  const endpoint = new URL(url);
  endpoint.searchParams.set('audience', audience);
  const response = await fetch(endpoint, { headers: { Authorization: `Bearer ${requestToken}` }, signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error(`GitHub identity request failed (HTTP ${response.status}).`);
  return (await response.json()).value;
}

async function studio(path, method = 'GET') {
  const token = await identity();
  const response = await fetch(`${api}/${path}`, {
    method, headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(30000), redirect: 'error',
  });
  if (!response.ok) throw new Error(`Studio ${path} failed (HTTP ${response.status}).`);
  return response.json();
}

const queue = await studio('queue');
await studio('heartbeat', 'POST');
console.log(`Ready: ${queue.ready}. Queued: ${queue.items.length}. Held: ${queue.held.length}. Claimed: ${queue.building.length}.`);
const held = { approval: 0, nonpublic: 0, existing_page: 0, draft_or_qa: 0, other: 0 };
for (const item of queue.held) {
  const reason = String(item.held || '');
  const category = /human final approval/i.test(reason) ? 'approval'
    : /internal or nonpublic/i.test(reason) ? 'nonpublic'
    : /live page already exists/i.test(reason) ? 'existing_page'
    : /draft|QA/i.test(reason) ? 'draft_or_qa' : 'other';
  held[category]++;
}
console.log(`Held reasons (counts only): ${JSON.stringify(held)}`);
