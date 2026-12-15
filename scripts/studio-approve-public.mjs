const audience = 'https://maios.marketingpowered.ai/site-builder';
const endpoint = 'https://maios.marketingpowered.ai/api/studio/api/ship/approve-public-once';
const { ACTIONS_ID_TOKEN_REQUEST_URL: url, ACTIONS_ID_TOKEN_REQUEST_TOKEN: requestToken } = process.env;
if (!url || !requestToken || process.env.GITHUB_ACTOR_ID !== '213895731') {
  throw new Error('Only the site owner may dispatch this approval workflow.');
}
const identityUrl = new URL(url);
identityUrl.searchParams.set('audience', audience);
const identity = await fetch(identityUrl, {
  headers: { Authorization: `Bearer ${requestToken}` }, signal: AbortSignal.timeout(10000), redirect: 'error',
});
if (!identity.ok) throw new Error(`GitHub identity request failed (HTTP ${identity.status}).`);
const token = (await identity.json()).value;
const response = await fetch(endpoint, {
  method: 'POST', headers: { Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(30000), redirect: 'error',
});
if (!response.ok) throw new Error(`MAIOS public batch approval failed (HTTP ${response.status}).`);
const result = await response.json();
if (!Number.isInteger(result.approved) || result.approved < 0) throw new Error('MAIOS returned an invalid approval count.');
console.log(`Public cards approved: ${result.approved}. Skipped: ${result.skipped || 0}. Already run: ${!!result.already_run}.`);
