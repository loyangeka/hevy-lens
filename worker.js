// Cloudflare Worker: Hevy OAuth token-exchange proxy (~30 lines, free tier).
// Secrets (wrangler secret put): HEVY_CLIENT_ID, HEVY_CLIENT_SECRET
// Vars: ALLOWED_ORIGIN = https://loyangeka.github.io
export default {
  async fetch(req, env) {
    const cors = { 'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
      'Access-Control-Allow-Methods': 'POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type' };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST' || !new URL(req.url).pathname.endsWith('/token'))
      return new Response('Not found', { status: 404, headers: cors });
    const body = await req.json().catch(() => ({}));
    const form = new URLSearchParams({ client_id: env.HEVY_CLIENT_ID,
      client_secret: env.HEVY_CLIENT_SECRET, grant_type: body.grant_type || '' });
    if (body.code) form.set('code', body.code);
    if (body.refresh_token) form.set('refresh_token', body.refresh_token);
    const r = await fetch('https://hevy.com/api/token', { method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: form });
    return new Response(await r.text(), { status: r.status,
      headers: { ...cors, 'Content-Type': 'application/json' } });
  }
};
