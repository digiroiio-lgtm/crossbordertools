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

Built for Vercel: import the repo, set `NEXT_PUBLIC_SITE_URL=https://yourgrowthtools.com`, deploy. Affiliate clicks and leads appear as JSON lines in Vercel logs (`affiliate_click`, `lead`) until a database/CRM is connected.

## Next steps

1. Connect leads to an email tool (Resend/HubSpot) so "Email me my stack" actually sends the list.
2. Store clicks in a database to compute EPC per tool and page.
3. Turkish version under `/tr`.
4. Comparison (`/compare/a-vs-b`), alternatives and country-route pages.
