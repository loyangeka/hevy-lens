# Hevy Lens

**See what your training data has been hiding.** Estimated 1RM trends, ACWR
readiness zones, structural balance, and a 24-week consistency heatmap —
insights the standard Hevy app doesn't show. Built for the Hevy Labs
Hackathon (Best Data Visualization).

![Screenshot placeholder](screenshot.png)

## Try it
Open `index.html` — a realistic 24-week Push/Pull/Legs demo dataset loads
instantly. Then either:
- **Connect with Hevy** (OAuth 2.0), or
- drag & drop your Hevy CSV export, or
- paste a personal Hevy API key (BYOK).

All processing happens in your browser. CSV files and API keys never leave
your device; OAuth tokens are stored in `localStorage` only.

## Hidden insights
- **ACWR fatigue zones** — acute (7d) vs chronic (28d) workload ratio with
  optimal / high-fatigue / overreaching zones, so you know whether today is
  a PR day or a deload day.
- **Structural balance** — Push vs Pull and Quad vs Posterior-chain set
  proportions over 8 weeks, exposing hidden imbalance.
- **Consistency heatmap** — 24 weeks × 7 days, colour = session volume,
  hover/tap for the session summary.
- **Plateau detection & PR table** — estimated 1RM (Epley) per exercise with
  actionable next-step suggestions.

## Architecture
- `index.html` — entire app, vanilla JS + canvas charts, no build step,
  ~20 KB. Deploys to GitHub Pages as-is.
- `auth.js` — Hevy OAuth 2.0 authorization-code flow (state check, token
  storage, rotating refresh tokens, disconnect).
- `worker.js` — ~30-line Cloudflare Worker (free tier) that performs the
  token exchange server-side so `client_secret` never reaches the browser,
  per https://developers.hevy.com/authentication.

## OAuth setup
1. Create an OAuth app in the Hevy Developer Portal (from 16 Dec 2026).
2. Register the redirect URI (your GitHub Pages URL).
3. Deploy `worker.js` with secrets `HEVY_CLIENT_ID` / `HEVY_CLIENT_SECRET`
   and var `ALLOWED_ORIGIN`.
4. Fill `HEVY_OAUTH_CONFIG` in `auth.js` (clientId + worker URL).

## Privacy
No analytics, no server-side storage of training data, no training of AI
models on user data. The Worker only forwards token-exchange requests.
