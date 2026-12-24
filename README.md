# YourGrowthTools

**Everything you need to grow your business.**
Discover, compare and connect the tools to launch, operate and scale a business — at home and across borders. Revenue comes from partner (affiliate) programs.

## What's in the MVP

| Page | Path |
|---|---|
| Home | `/` |
| Growth Stack wizard (4 questions → personalised tools + email capture) | `/stack` |
| All tools / tool detail / category comparison | `/tools`, `/tools/[slug]`, `/categories/[slug]` |
| Calculators: EOR cost, UK LTD cost, 3PL cost | `/calculators/...` |
| Affiliate redirect + click log | `/go/[slug]?src=...` |
| Lead capture endpoint | `POST /api/lead` |
| Affiliate disclosure, sitemap, robots | `/disclosure`, `/sitemap.xml`, `/robots.txt` |

## AI Tool Matchmaking (`/find`)

Visitors describe their need in plain English or Turkish. The engine:
1. **Understands the request** (`lib/match/intent.ts`) — needs, target market, home country, business type, budget, team size. Works with no AI key. If `ANTHROPIC_API_KEY` is set on Vercel, Claude refines this step (`lib/match/llm.ts`, model via `MATCH_AI_MODEL`).
2. **Asks max 3 questions** only when the answer would change the result (`lib/match/questions.ts`).
3. **Scores every tool out of 100** (`lib/match/score.ts`): core need 30, budget 15, market 15, features 10, company size 10, integrations 5, ease 5, scalability 5, support 5. **Commission is never used** (a test enforces this).
4. Shows **top 3 cards**, **Complete My Stack**, **Compare**, and a separate **Data Confidence** level.

Searches are logged as `search` and unmet demand as `no_match` in Vercel logs (emails/phone numbers removed).

Matching data per tool lives in `data/profiles.ts`. After checking a provider's site, change its `verification` fields to `"verified"` — confidence and budget scoring improve automatically.

## MCP server (`/api/mcp`)

Read-only MCP server so Claude, ChatGPT and other assistants can use our matcher and verified data. Tools: `lib/mcp/server.ts`; public listing: `server.json`. To publish a change to the directories, raise `version` in `server.json`; `.github/workflows/mcp-registry.yml` does the rest. Guide in Turkish: `docs/mcp-dizinleri.md`.

## Everyday edits (no coding knowledge needed)

- **Add or edit a tool:** `data/tools.ts` — copy an existing block and change the text.
- **Got approved by a partner program?** Paste your personal link into that tool's `affiliateUrl: ""` and set `status: "approved"`. Every "Visit" button on the site switches automatically.
- **Commission notes** (`commission`) are for you only; they are never shown on the site.
- **Import the full 413-program list:** `npm run import:csv -- path/to/file.csv` → creates `data/tools.generated.ts` for review.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # recommendation engine tests
npm run build   # production build
```

## Deploy

Built for Vercel: import the repo, set `NEXT_PUBLIC_SITE_URL=https://www.yourgrowthtools.com` (optional; that is the default), deploy. Affiliate clicks and leads appear as JSON lines in Vercel logs (`affiliate_click`, `lead`) until a database/CRM is connected.

## Next steps

1. Connect leads to an email tool (Resend/HubSpot) so "Email me my stack" actually sends the list.
2. Store clicks in a database to compute EPC per tool and page.
3. Turkish version under `/tr`.
4. Comparison (`/compare/a-vs-b`), alternatives and country-route pages.
