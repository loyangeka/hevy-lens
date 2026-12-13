# Hevy Lens

**See what your training data has been hiding.** Estimated 1RM trends, ACWR
readiness zones, structural balance, and a 24-week consistency heatmap —
insights the standard Hevy app doesn't show. Built for the Hevy Labs
Hackathon (Best Data Visualization).

**Live app: https://loyangeka.github.io/hevy-lens/**

![Hevy Lens dashboard — 24-week demo dataset](screenshot.png)

## Try it (30 seconds)
Open the live app — a realistic 24-week Push/Pull/Legs demo dataset loads
instantly, no account needed. Then either:
- **Connect with Hevy** (OAuth 2.0, read-only scopes) to see your own data, or
- drag & drop your Hevy CSV export, or
- paste a personal Hevy API key (BYOK).

All processing happens in your browser. CSV files and API keys never leave
your device; OAuth tokens are stored in `localStorage` only.

New accounts are handled gracefully: with zero or one workout logged, every
chart still renders honestly (single-point charts, an ACWR note explaining
that ~4 weeks of history are needed, and a heatmap that marks your first
session in your local timezone).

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
- **Share card** — one click renders a 1080×1350 PNG of your readiness,
  balance, and last-4-weeks stats for social sharing.

## Architecture
- `index.html` — entire app, vanilla JS + canvas charts, no build step,
  ~25 KB. Deploys to GitHub Pages as-is.
- `auth.js` — Hevy OAuth 2.0 authorization-code flow (state check, token
  storage, rotating refresh tokens, disconnect).
- `worker.js` — ~30-line Cloudflare Worker (free tier) that performs the
  token exchange server-side so `client_secret` never reaches the browser,
  per https://developers.hevy.com/authentication.

## OAuth setup
1. Create an OAuth app in the Hevy Developer Portal.
2. Register the redirect URI (your GitHub Pages URL).
3. Deploy `worker.js` with secrets `HEVY_CLIENT_ID` / `HEVY_CLIENT_SECRET`
   and var `ALLOWED_ORIGIN`.
4. Fill `HEVY_OAUTH_CONFIG` in `auth.js` (clientId + worker URL).

The production app is already registered and verified end-to-end:
authorization → Worker token exchange → workout fetch → dashboard render,
including empty and single-workout accounts.

## Privacy
No analytics, no server-side storage of training data, no training of AI
models on user data. The Worker only forwards token-exchange requests.
