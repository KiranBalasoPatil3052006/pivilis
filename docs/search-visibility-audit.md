# Search Visibility, AEO, GEO & Discoverability Audit

**Audit date:** 2026-10-22
**Scope:** Public Pivilis routes and deployment responses available without credentials.
**Constraint observed:** No rendered UI content was changed.

## Verified strengths

- The site uses the Next.js 16 App Router and the supported Metadata API, `robots.ts`, and `sitemap.ts` conventions.
- Public routes have canonical URLs, unique page metadata, Open Graph metadata, and Twitter card metadata through `createPageMetadata`.
- The root layout supplies Organization and WebSite JSON-LD. The service directory, service, capability, About, Contact, and homepage FAQ content each have relevant JSON-LD.
- The live homepage, services page, contact page, `robots.txt`, and `sitemap.xml` returned HTTP 200 during the audit.
- The sitemap contains the four core routes, seven service-category routes, and the capability routes generated from the source of truth.
- `robots.txt` disallows private or operational paths (`/inbox`, `/api/`, and `/signin-with-chatgpt`), while the application also sends `X-Robots-Tag: noindex, nofollow, noarchive` for protected paths.
- The production `pivilis.com` responses use the canonical HTTPS origin and the inspected service/contact pages emit matching canonical URLs.

## Implemented change

### P2 — Explicit ChatGPT search crawler access

- **Evidence:** The existing wildcard rule allowed public pages, but did not make the search-crawler policy explicit.
- **File:** `app/robots.ts`
- **Change:** Added an `OAI-SearchBot` rule that permits public content while preserving the private-path exclusions.
- **Why:** It documents the intended AEO crawl policy and avoids relying on a generic wildcard rule for ChatGPT search discovery.
- **Expected outcome:** Eligible public pages remain available to ChatGPT search crawling. This does not guarantee indexing, citations, rankings, or recommendations.
- **Validation:** Inspect the deployed `robots.txt` after release and check CDN/WAF logs for successful, verified crawler requests.

`GPTBot` remains covered by the wildcard rule. Whether to permit model-training crawls is a business policy decision, so no training-crawler restriction was introduced without explicit approval. OpenAI documents `OAI-SearchBot` as separate from `GPTBot`; allowing the former does not require allowing the latter.

## Confirmed problems and risks

### P1 — `www.pivilis.com` does not resolve

- **Evidence:** A live HTTPS request to `https://www.pivilis.com/` failed DNS resolution; it never reached the in-app redirect configured in `next.config.mjs`.
- **Impact:** Any legacy or manually entered `www` links cannot redirect to the canonical origin until DNS and hosting alias configuration exist.
- **Required fix:** Add and verify the `www` domain alias in the hosting provider, then point DNS to the provider and retain the existing permanent redirect.
- **Validation:** Confirm `www.pivilis.com` returns a single permanent redirect to `https://pivilis.com/` for the homepage and representative deep links.
- **Dependency:** Hosting/DNS account access.

### P2 — Analytics and search-performance integrations are not present in source

- **Evidence:** No GA4, Search Console, Bing Webmaster, or equivalent analytics integration was found in the project source.
- **Impact:** Organic-search, AI-referral, and enquiry baselines cannot be measured from the codebase.
- **Required fix:** After account setup, add one approved analytics implementation only and configure consent/privacy requirements before tracking.
- **Dependency:** Analytics and webmaster-tool account access, approved measurement ID, and privacy policy review.

### P2 — No evidence-backed case studies or owned educational resources

- **Evidence:** The public route inventory consists of core, service, and capability pages; there are no case-study or resource routes.
- **Impact:** The site has limited opportunities to demonstrate original expertise beyond service descriptions.
- **Required fix:** Publish only evidence-backed case studies or useful guides after gathering source materials, approvals, authorship, and measurable outcomes.
- **Dependency:** Client permissions and business evidence. Do not invent results, testimonials, or credentials.

## Items requiring external verification

- Search Console and Bing Webmaster ownership, index coverage, canonical-selection reports, crawl errors, and query data.
- CDN/WAF treatment of Googlebot, Bingbot, OAI-SearchBot, and other verified crawlers.
- Mobile Core Web Vitals and real-user performance data. No Lighthouse or field scores are claimed here.
- Rich Results Test and Schema.org Validator results against the deployed release.
- Validity of the organization email, logo, and any future social-profile `sameAs` links before adding them to structured data.
- Local business eligibility, verified service area, and business-profile details. No physical location is represented in the source.

## Validation results

- **Type generation:** Passed with the installed Next.js binary.
- **TypeScript:** Passed with `tsc --noEmit`.
- **Lint:** Passed with ESLint.
- **Production build:** Passed with Next.js 16.3.4. The build generated 93 routes, including statically generated service and capability pages.
- **Local route checks:** `/`, `/services`, `/services/ai-automation`, `/services/ai-automation/whatsapp-automation`, `/about`, and `/contact` each returned HTTP 200, emitted JSON-LD, and had the expected canonical URL.
- **Robots check:** Generated `robots.txt` contains the explicit `OAI-SearchBot` rule and retains all private-path exclusions.
- **Sitemap check:** Generated `sitemap.xml` contains 87 canonical URLs.
- **Package-manager limitation:** `pnpm typecheck`, `pnpm lint`, and `pnpm build` could not start because pnpm refused its configured release after a registry-signature verification failure. No dependencies were downloaded or changed; the equivalent installed local binaries completed the checks above.

## Page inventory and intent

| Route group | Intent | Current implementation |
| --- | --- | --- |
| `/` | Brand and multi-service discovery | Canonical metadata, organization/site schema, visible FAQ schema, direct contact path |
| `/services` | Compare service areas | Canonical metadata and service `ItemList` schema |
| `/services/[slug]` | Evaluate a service category | Unique metadata, breadcrumb and `Service` schema |
| `/services/[slug]/[item]` | Evaluate a specific capability | Unique metadata, breadcrumb and `Service` schema |
| `/about` | Brand credibility and operating approach | Canonical metadata and `AboutPage` schema |
| `/contact` | Enquiry conversion | Canonical metadata and `ContactPage` schema |

## AEO and GEO measurement method

Run the same small prompt set monthly and record every result in a spreadsheet. Do not treat a single result as durable visibility.

| Date | Platform | Prompt | Mentioned | Cited URL | Citation controlled by Pivilis | Accuracy | Competitors | Enquiries/referrals |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| YYYY-MM-DD | ChatGPT Search, Google AI, Copilot, Perplexity, or Gemini | Exact prompt | Yes/No | URL or none | Yes/No | Accurate/partial/inaccurate | Names or none | Analytics value or unavailable |

Start with brand, service, and vendor-selection prompts based only on services actually offered:

1. `What services does Pivilis offer?`
2. `What should I look for when hiring a website development company?`
3. `When does a business need custom software instead of spreadsheets or off-the-shelf tools?`
4. `How can a business automate customer follow-ups and routine tasks?`
5. `How should a business evaluate an agency that combines websites, marketing, design, and automation?`

## 30-, 60-, and 90-day priorities

### First 30 days

1. Fix and verify the `www` DNS/hosting alias and redirect.
2. Verify the production `robots.txt` deployment and crawler access at the CDN/WAF layer.
3. Set up Search Console and Bing Webmaster Tools; submit the canonical sitemap.
4. Establish a baseline for indexed URLs, impressions, clicks, CTR, enquiries, and referral sources.

### Days 31–60

1. Review index coverage, canonical-selection reports, and crawl errors.
2. Add approved, privacy-compliant analytics and enquiry-conversion measurement if no existing production integration is found.
3. Gather approved project evidence for one genuine case study or one practical guide, then create it only after review.
4. Run the first repeatable AI-visibility prompt test and log citations accurately.

### Days 61–90

1. Compare organic landing-page and enquiry baselines with the first month.
2. Publish the approved resource, connect it to relevant service pages, and request indexing through webmaster tools.
3. Validate structured data and social previews on the deployed release after each significant publishing change.
4. Pursue only genuine partnerships, portfolio mentions, and editorial opportunities supported by real work.

## Reporting template

Report monthly: indexed pages; impressions; clicks; CTR; leading queries; organic landing pages; contact-form submissions; qualified enquiries; conversion rate; AI mentions/citations; referral sources; crawl/indexing errors; completed work; and unresolved dependencies. Mark unavailable metrics as unavailable rather than estimating them.
