# Pivilis Current-State Audit

**Audit date:** 2026-10-24 (Asia/Kolkata)  
**Scope:** Repository and local production-build validation. Production responses and external account data were not rechecked in this session.

## Architecture and deployment

- **Framework:** Next.js `16.3.4`, React `19.2.6`, TypeScript, App Router.
- **Runtime/package manager:** Node.js `>=22.13.0`; pnpm `10.26.0` is declared in `package.json`.
- **Deployment configuration:** `vercel.json` identifies a Next.js deployment with the frozen-lockfile install command and Next build command. This establishes configuration intent only; no Vercel account or deployment was accessed.
- **Routes:** Four core public pages, seven service-category routes, 76 capability routes, generated `robots.txt`, generated `sitemap.xml`, manifest, protected `/inbox`, and `/api/enquiries`.
- **Local production build:** generated 93 application routes successfully.

## Current technical configuration

| Area | Local source and rendered evidence | Status |
| --- | --- | --- |
| Canonical domain | `https://pivilis.com` is the configured `SITE_URL`; rendered representative pages use canonical URLs on that host | VERIFIED LOCALLY |
| Host redirect intent | `next.config.mjs` permanently redirects the `www.pivilis.com` host to the apex hostname | VERIFIED IN SOURCE; live DNS/redirect UNKNOWN |
| Metadata | Shared factory sets titles, descriptions, canonical URLs, Open Graph, Twitter, and index/follow directives for public pages | VERIFIED LOCALLY |
| Robots | Generated robots allows public paths, explicitly includes `OAI-SearchBot`, blocks `/inbox`, `/api/`, and `/signin-with-chatgpt`, and references the sitemap | VERIFIED LOCALLY |
| Sitemap | Generated sitemap contains 87 unique apex HTTPS URLs: 4 core, 7 category, and 76 capability URLs | VERIFIED LOCALLY |
| Private routes | `/inbox` and `/api/:path*` receive `X-Robots-Tag: noindex, nofollow, noarchive`; `inbox` also has noindex metadata | VERIFIED IN SOURCE |
| Structured data | Organization/WebSite graph plus page-level JSON-LD; sampled rendered schemas parse as JSON | VERIFIED LOCALLY |
| Internal navigation | Route inventory and representative public links resolve locally; no broken destination found in sampled paths | PARTIALLY VERIFIED |
| Images and semantics | Next Image is used broadly; decorative images use empty alt text; representative content images have authored alt values | PARTIALLY VERIFIED |
| Analytics | No GA4, GTM, or similar configured implementation found in source | VERIFIED IN SOURCE |

## Local response baseline

| URL | Local HTTP status | Canonical/schema observation |
| --- | --- | --- |
| `/` | 200 | Canonical `https://pivilis.com`; 2 parseable JSON-LD blocks |
| `/about` | 200 | Canonical apex URL; 2 parseable JSON-LD blocks |
| `/contact` | 200 | Canonical apex URL; 2 parseable JSON-LD blocks |
| `/services` | 200 | Canonical apex URL; 2 parseable JSON-LD blocks |
| `/services/ai-automation` | 200 | Canonical apex URL; 2 parseable JSON-LD blocks |
| `/services/website-development` | 200 | Sampled route returned 200 |
| `/services/video-editing-production` | 200 | Sampled route returned 200 |
| `/services/ai-automation/whatsapp-automation` | 200 | Canonical apex URL; 2 parseable JSON-LD blocks |
| `/robots.txt` | 200 | Includes OAI-SearchBot and canonical sitemap URL |
| `/sitemap.xml` | 200 | 87 unique URLs; no `www` URLs |
| `/does-not-exist` | 404 | Expected not-found behavior |

## Historical delta

- The historical `reports/PIVILIS_CURRENT_STATE_AND_DELTA.md` accurately describes the source-side OAI-SearchBot rule and canonical/sitemap architecture. This audit revalidated them locally.
- The earlier live observations remain historical. No current production HTTP, DNS, Search Console, Bing Webmaster Tools, analytics, Vercel, or external-profile account access was used.
- The Step 1 external question bank, entity audit, action plan, and owner checklist exist and were preserved. Their third-party directory findings remain owner-confirmation items rather than website facts.

## Constraints and unverified items

- Current production `robots.txt`, sitemap, canonical tags, response headers, redirect behavior, and host DNS state are unknown until tested after deployment.
- No search-performance data, real-user Core Web Vitals, crawl statistics, indexing reports, or keyword volumes were available.
- No external profile was created, claimed, changed, or verified.
- The public company location, leadership details, pricing, service area, reviews, case studies, credentials, and international operations remain outside the permitted evidence set.

## Relevant guidance

- Google explains that the normal technical and SEO requirements also apply to its AI search features, and eligibility does not guarantee appearance: [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features).
- Google frames AEO/GEO as SEO for generative search rather than a separate technical shortcut: [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).
- OpenAI documents different crawler purposes and controls: [OpenAI crawlers](https://developers.openai.com/api/docs/bots).
