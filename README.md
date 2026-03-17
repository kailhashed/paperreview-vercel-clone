# Agentic AI Reviewer (PaperReview clone)

This is a stable Next.js clone inspired by the PaperReview UI/flow:
- Upload PDF + email (+ optional target venue)
- Generate an AI review
- View review by access token

The UI theme is aligned to the provided reference dashboard screenshot.

## Repo layout
- `app/`: Next.js (App Router) application
- `agents/`: parallel-agent workflow scaffolding (optional)

Vercel is configured to deploy from `app/` via `vercel.json`.

## Local development

### Prerequisites
- Node.js (LTS recommended)

### Setup

```powershell
cd app
copy .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

Required:
- `GEMINI_API_KEY`: used by `/api/review/create`

Recommended:
- `PUBLIC_BASE_URL`: used to build token links in emails (e.g. `http://localhost:3000` locally, your Vercel URL in prod)

Optional:
- `GEMINI_MODEL` (default `gemini-1.5-flash`)
- `OPENAI_API_KEY` / `OPENAI_MODEL`: optional fallback provider (if you choose OpenAI instead of Gemini)
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`: if set, the server emails the token link to the submitted address
- KV env vars (for production persistence): `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` (or `KV_REST_API_URL`, `KV_REST_API_TOKEN`)

### Storage notes
- In production, you should configure a Redis/KV integration so reviews persist.
- In local dev (or if KV isn’t configured), the app falls back to writing JSON files to `app/.localdata/`.

## Deploy to Vercel

1. Create a new Vercel project from this GitHub repo.
2. Ensure **Root Directory** is `app/` (or keep `vercel.json` as-is).
3. Set environment variables in Vercel Project Settings:
   - `GEMINI_API_KEY`
   - `PUBLIC_BASE_URL` (your deployed URL)
   - (optional) `RESEND_API_KEY`, `RESEND_FROM_EMAIL`
   - (recommended) Redis/KV variables from your integration
4. Deploy and verify:
   - upload works
   - token is returned
   - `/review?token=...` loads the generated review

## Reference
- View Review page content structure matches [`paperreview.ai/review`](https://paperreview.ai/review).

