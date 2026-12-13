// Hevy OAuth 2.0 (authorization code). Token exchange happens in the
// Cloudflare Worker (worker.js) so client_secret never reaches the browser.
// Spec: https://developers.hevy.com/authentication
const HEVY_OAUTH_CONFIG = {
  clientId: '4bd4d9b9472baad8b83930aa17815d0b',           // from Hevy Developer Portal (16 Dec 2026)
  redirectUri: location.origin + location.pathname,
  authUrl: 'https://hevy.com/oauth/authorize',
  tokenProxyUrl: 'https://hevy-lens-auth.loyangeka.workers.dev/token',
  scope: ''                                       // scopes per Developer Portal
};
const HevyAuth = {
  connect() {
    const state = crypto.randomUUID();
    sessionStorage.setItem('hevyOAuthState', state);
    const p = new URLSearchParams({ client_id: HEVY_OAUTH_CONFIG.clientId,
      redirect_uri: HEVY_OAUTH_CONFIG.redirectUri, state });
    location.href = `${HEVY_OAUTH_CONFIG.authUrl}?${p}`;
  },
  async handleCallback() {
    const q = new URLSearchParams(location.search);
    if (q.get('error')) throw new Error('Hevy authorization declined.');
    const code = q.get('code'); if (!code) return false;
    if (q.get('state') !== sessionStorage.getItem('hevyOAuthState'))
      throw new Error('OAuth state mismatch — please reconnect.');
    const r = await fetch(HEVY_OAUTH_CONFIG.tokenProxyUrl, { method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ grant_type: 'authorization_code', code }) });
    if (!r.ok) throw new Error('Token exchange failed (' + r.status + ').');
    this.save(await r.json());
    history.replaceState({}, '', location.pathname);
    return true;
  },
  save(t) { localStorage.setItem('hevyTokens', JSON.stringify(
    { ...t, expires_at: Date.now() + (t.expires_in || 3600) * 1000 })); },
  tokens() { try { return JSON.parse(localStorage.getItem('hevyTokens')); } catch { return null; } },
  async accessToken() {
    const t = this.tokens(); if (!t) return null;
    if (Date.now() < t.expires_at - 60000) return t.access_token;
    const r = await fetch(HEVY_OAUTH_CONFIG.tokenProxyUrl, { method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ grant_type: 'refresh_token', refresh_token: t.refresh_token }) });
    if (!r.ok) { this.disconnect(); return null; }
    const nt = await r.json(); this.save(nt); return nt.access_token; // refresh token rotates
  },
  disconnect() { localStorage.removeItem('hevyTokens'); }
};
