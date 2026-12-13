# Deploy guide (mobile browser friendly)

## 1. GitHub Pages — loyangeka/hevy-lens
1. Open github.com in your phone browser, log in as `loyangeka`.
2. New repository → name `hevy-lens` → Public → Create.
3. "uploading an existing file" → upload `index.html`, `auth.js`, `README.md`,
   `sample_hevy.csv` (not `worker.js` — that goes to Cloudflare).
4. Repo Settings → Pages → Source: Deploy from branch `main`, folder `/ (root)`.
5. Wait ~1 minute. Live URL: `https://loyangeka.github.io/hevy-lens/`
6. Open it on your phone: demo dashboard should load instantly.

## 2. Hevy Developer Portal (opens 16 Dec 2026)
1. Create a Hevy account if you don't have one; open developers.hevy.com.
2. Create an OAuth app named **Hevy Lens**.
3. Redirect URI: `https://loyangeka.github.io/hevy-lens/`
4. Copy the **client ID** and **client secret** (secret stays secret).

## 3. Cloudflare Worker (free) — token exchange proxy
1. dash.cloudflare.com → Workers & Pages → Create Worker → name `hevy-lens-auth`.
2. Replace the code with `worker.js` from this repo → Deploy.
3. Worker Settings → Variables: add secrets `HEVY_CLIENT_ID`,
   `HEVY_CLIENT_SECRET`, and var `ALLOWED_ORIGIN=https://loyangeka.github.io`.
4. Copy the Worker URL, e.g. `https://hevy-lens-auth.<you>.workers.dev`.

## 4. Wire it up
In `auth.js` set:
- `clientId` = your Hevy client ID
- `tokenProxyUrl` = `https://hevy-lens-auth.<you>.workers.dev/token`
Commit via GitHub web editor. Test **Connect with Hevy** on your phone.

## 5. Submit (before 16 Jan 2027 23:59 PST)
1. Request integration review in the Developer Portal if prompted.
2. Complete the official Hevy Labs submission form: category
   **Best Data Visualization**, live URL, testing instructions
   ("Open the link — demo loads instantly. Connect with Hevy to see your
   own ACWR, balance and heatmap.").
3. Never paste API keys or the client secret into the form.
