# Pivilis Growth-System Baseline Addendum

**Prepared:** 2026-10-23 (Asia/Kolkata)
**Baseline source:** [`../PIVILIS_VISIBILITY_AUDIT.md`](../PIVILIS_VISIBILITY_AUDIT.md)
**Scope:** Current repository and the safe live checks completed on 2026-10-22. No live recheck was run on 2026-10-23 because the execution connector quota was unavailable.

## Confirmed current state

- Pivilis is a Next.js 16.3.4 App Router site using TypeScript and Vercel configuration.
- The current service inventory contains seven categories and 76 capability pages. Priority services supplied by the business are AI Automation, Website Development, and Video Editing & Advertising.
- The homepage, services, About, Contact, one priority service route, and one capability route previously returned `200` with canonical tags, `index, follow`, and JSON-LD.
- The live sitemap contained 87 canonical non-`www` URLs. The live robots file allowed public content and disallowed private/infrastructure paths.
- `www.pivilis.com` did not resolve in the live check. The repository redirect cannot repair DNS or hosting-alias absence.
- No GA4, GTM, analytics pixel, Search Console, Bing Webmaster Tools, or conversion event implementation was found in source.
- Footer links use generic X, Instagram, and WhatsApp landing URLs. They are not evidence of official Pivilis accounts.

## Fixed business inputs from owner brief

| Input | Use in planning | Implementation boundary |
| --- | --- | --- |
| Salem, Tamil Nadu, India | Local-market research and eligible profile planning | Do not publish an address or claim walk-in premises without verified details |
| Visits customers | Possible service-area business eligibility check | Confirm operating hours, address/privacy and Google policy before a Business Profile |
| India-wide and international customers | Segment research and conversion measurement | Do not make location promises or create thin city pages |
| AI Automation, Website Development, Video Editing & Advertising | Initial content, conversion, and measurement focus | Broader seven-service offering remains intact |

## Priority register

| ID | Priority | Finding | Owner action | Validation |
| --- | --- | --- | --- | --- |
| B-01 | P1 | `www` host did not resolve | Configure DNS and Vercel/hosting alias | One-hop redirect test for root and deep URL |
| B-02 | P2 | No measured search/conversion baseline | Verify Search Console, Bing Webmaster Tools, and analytics approach | Dated initial exports and tested form event |
| B-03 | P2 | Priority pages have no verified project evidence | Collect approved examples, constraints, and outcomes | Editorial approval and factual review |
| B-04 | P2 | Local eligibility/details are unverified | Confirm service-area business facts before any profile or local schema | Owner evidence and policy review |
| B-05 | P2 | Generic social destinations | Supply official URLs or remove placeholders | Manual link verification |

## Sources

- [Google Search Essentials](https://developers.google.com/search/docs/essentials) — access date 2026-10-23.
- [Google guidance for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) — access date 2026-10-23.
- [OpenAI crawlers](https://developers.openai.com/api/docs/bots) — access date 2026-10-23.
- [Bing AI Performance announcement](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/) — access date 2026-10-23.
