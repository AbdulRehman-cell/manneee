# Deploy Guide — Manneee (Render)

Deploy this app to Render in under 5 minutes using Docker.

## Prerequisites

- A [Render](https://render.com) account (free)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) cluster (free tier works) — copy your connection string
- This repo pushed to GitHub/GitLab

## Option A — One-Click via `render.yaml` (recommended)

1. Push your code (with `render.yaml` included) to GitHub:
   ```bash
   git add .
   git commit -m "Add Render deployment config"
   git push origin main
   ```

2. Go to [Render Dashboard](https://dashboard.render.com) → **New** → **Blueprint** → connect your repo. Render auto-detects `render.yaml`.

3. When prompted, set these environment variables (Render will ask since they're marked `sync: false`):
   - `MONGODB_URI` → your MongoDB Atlas connection string
   - `CORS_ORIGIN` → your Render app URL, e.g. `https://manneee.onrender.com` (you'll get this after first deploy — update it once, redeploy)

Render builds the Dockerfile and deploys automatically. Done. 🎉

## Option B — Manual Web Service Setup

```bash
# 1. Push code to GitHub
git push origin main

# 2. In Render Dashboard: New -> Web Service -> connect repo
#    Runtime: Docker | Dockerfile path: ./Dockerfile

# 3. Add env vars in the Render dashboard (Environment tab):
#    NODE_ENV=production
#    MONGODB_URI=<your atlas uri>
#    CORS_ORIGIN=<your render service url>
```

Click **Create Web Service** — Render builds and deploys.

## Enable Auto-Deploy via GitHub Actions (optional but included)

1. In Render → your service → **Settings** → copy the **Deploy Hook URL**.
2. In GitHub repo → **Settings** → **Secrets and variables** → **Actions** → add secret:
   - Name: `RENDER_DEPLOY_HOOK_URL`
   - Value: (paste the hook URL)
3. Every push to `main` now runs tests, builds, and triggers a Render deploy automatically.

## Local Testing Before You Deploy

```bash
# Build and run everything locally with Docker Compose (includes MongoDB)
docker compose up --build

# App available at http://localhost:5000
# Health check: http://localhost:5000/api/health
```

## Required: Add a Health Check Route

Render (and the Dockerfile `HEALTHCHECK`) expects `GET /api/health` to return `200`. Add this to `server/index.js` if missing:

```js
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});
```

## Troubleshooting

- **Build fails on client**: confirm `client/package.json` has a `build` script outputting to `client/dist` (Vite default). If using CRA, output is `client/build` — update `Dockerfile` (`COPY --from=client-build /app/client/build ...`) and `.dockerignore` accordingly.
- **App crashes on boot**: check `MONGODB_URI` is set correctly in Render's Environment tab.
- **CORS errors**: ensure `CORS_ORIGIN` matches your exact deployed frontend URL (no trailing slash).