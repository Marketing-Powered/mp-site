export async function studioWorkflowIdentity() {
  const { ACTIONS_ID_TOKEN_REQUEST_URL: url, ACTIONS_ID_TOKEN_REQUEST_TOKEN: requestToken } = process.env;
  if (!url || !requestToken) return '';
  const endpoint = new URL(url);
  endpoint.searchParams.set('audience', 'https://maios.marketingpowered.ai/site-builder');
  const response = await fetch(endpoint, { headers: { Authorization: `Bearer ${requestToken}` }, signal: AbortSignal.timeout(10000), redirect: 'error' });
  if (!response.ok) throw new Error(`GitHub identity request failed (HTTP ${response.status}).`);
  return (await response.json()).value || '';
}
