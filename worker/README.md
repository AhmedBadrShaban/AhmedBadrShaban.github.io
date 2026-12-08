# Portfolio chat: the Worker

A small Cloudflare Worker that holds the Gemini API key, rate limits callers and
answers from `knowledge.md`. The browser never sees the key.

## What it costs

Free. Cloudflare Workers free plan: 100,000 requests a day, and the KV free plan
covers the counters (this design uses about two KV writes per message). Gemini's
free tier covers the model. The Worker caps itself at 150 answers a day and 6 per
IP per 10 minutes, so it stays inside both.

## One-time setup (three steps, all in a terminal on your machine)

```bash
cd worker
npm install                     # once, installs wrangler

# 1. Log in to Cloudflare (opens a browser tab, free account is fine)
npx wrangler login

# 2. Create the counter store, then paste the printed id into wrangler.toml
npx wrangler kv namespace create RATE_KV
#    [[kv_namespaces]] binding = "RATE_KV"  id = "<paste it here>"

# 3. Store the Gemini key as a secret, then deploy
npx wrangler secret put GEMINI_API_KEY     # paste the key from aistudio.google.com/apikey
npx wrangler deploy
```

`wrangler deploy` prints the Worker URL, something like
`https://ahmed-portfolio-chat.<your-subdomain>.workers.dev`.

That URL plus `/chat` is the widget's endpoint. Put it in the two places in
`INTEGRATION.md`.

## Checking it is alive

```bash
curl https://<worker-url>/health
# {"ok":true,"provider":"gemini","model":"gemini-3.6-flash","limits":{"perIp":6,"perDay":150}}

curl -X POST https://<worker-url>/chat \
  -H 'content-type: application/json' \
  -H 'origin: https://ahmedbadrshaban.github.io' \
  -d '{"message":"What has he built?"}'
```

A request with any other Origin gets 403. That is the allow-list in
`ALLOWED_ORIGINS`; add a domain there if the site ever moves.

## Local development

```bash
cp .dev.vars.example .dev.vars    # then fill in GEMINI_API_KEY
npx wrangler dev --port 8787
```

## Changing the answers

Everything the assistant knows is in `knowledge.md`. Edit that file and run
`npx wrangler deploy` again. No code change needed. The file also carries the
guardrails (no salary numbers, no invented facts, third person, handoff to
WhatsApp and email), so treat the "Hard rules" section as load-bearing.

## Models

`MODEL` in `wrangler.toml` is the primary, `FALLBACK_MODEL` the one it retries
when the primary returns 429 or 5xx. On 8 Dec 2026 `gemini-3.8-flash` was
returning 503 UNAVAILABLE (high demand) and `gemini-3.6-flash` worked, so 3.6 is
the primary. Switch `MODEL` back to `gemini-3.8-flash` when it is healthy; the
fallback covers it either way.

To use Groq instead, set `PROVIDER = "groq"`, add `GROQ_API_KEY` as a secret and
`GROQ_MODEL` (for example `openai/gpt-oss-120b`). The Worker speaks the
OpenAI-compatible shape there.

## Privacy note

On Gemini's free tier Google states that prompts are used to improve its
products. Visitor questions about Ahmed's work are in that stream. The paid tier
turns it off but is not free. If that matters, switch `PROVIDER` to Groq or to
another provider and keep the same Worker.
