# Pivilis.com — Comprehensive SEO, AEO & GEO Baseline Audit

## 1. Executive Summary

**Audit timestamp:** 2026-10-22 15:14:38 +05:30 (Asia/Kolkata)
**Audited site:** [https://pivilis.com/](https://pivilis.com/)
**Observed canonical host:** `https://pivilis.com`
**Framework:** Next.js 16.3.4, App Router, TypeScript
**Public URLs discovered:** 87 URLs in the live XML sitemap: 4 core pages, 7 service-category pages, and 76 capability pages.

Pivilis presents itself as a practical, multi-disciplinary digital partner for businesses. The source and rendered website confirm seven service areas: AI & Automation; Social Media & Content; Video Editing & Production; Marketing & Advertising; Website Development; Custom Software Development; and UI/UX & Product Design. The visible target audience is businesses and business owners who need connected digital work rather than several separate providers. No specific country, city, physical address, vertical specialization, legal entity, or local service area could be verified.

### Visibility readiness

- **Technical SEO:** Good observed baseline. Important sampled public URLs return `200`, use canonical URLs on the non-`www` host, emit index/follow metadata, and have generated metadata and JSON-LD.
- **AEO:** Moderate observed readiness. The site explains its service taxonomy clearly, uses accessible server-rendered HTML in sampled responses, and exposes structured service information. Some key H1s are brand-led rather than topic-led, and there is no evidence-backed resource or case-study layer.
- **GEO/entity clarity:** Moderate observed readiness. The Organization, WebSite, service, and breadcrumb entities are present, but external entity corroboration, official profile URLs, case studies, authors, and third-party mentions are unverified.
- **Measured visibility:** Unavailable. No analytics, Search Console, Bing Webmaster Tools, backlink data, ranking data, or reproducible AI-answer-platform observations were available.

### Major confirmed strengths

1. Metadata, canonical URLs, Open Graph, Twitter cards, robots, sitemap, and structured data use the current Next.js App Router conventions.
2. The sitemap contains 87 non-`www` canonical URLs and excludes the protected inbox and API routes.
3. Sampled core, service, and capability URLs returned `200` with canonical URLs, `index, follow` meta robots, and JSON-LD.
4. Service categories and capability pages use source-driven dynamic metadata, static parameters, breadcrumbs, and `Service` schema.
5. The contact form has a visible, direct enquiry path; the source includes server-side validation and a private enquiry route is protected from indexing.

### Major confirmed problems and risks

1. `www.pivilis.com` did not resolve during the live check, so the existing application-level redirect cannot receive or redirect `www` traffic.
2. The deployed `robots.txt` did not yet contain the working-tree `OAI-SearchBot` rule. Production currently allows public pages through the wildcard rule, but the explicit intended policy is not deployed.
3. The source has no observable analytics, search-performance, or conversion-tracking integration, preventing a reliable performance baseline.
4. Footer social links point only to platform homepages (`x.com`, `instagram.com`, and `wa.me/`), not verified official Pivilis profiles. This weakens entity consistency and can send users to the wrong destination.
5. No case-study, blog, or resource route was found. This is not a defect by itself, but it limits original evidence and information-led discovery opportunities.

### Recommended first five actions

1. Configure the `www` DNS/hosting alias and verify one permanent redirect from `www` to the canonical non-`www` host.
2. Deploy and verify the explicit `OAI-SearchBot` rule, then inspect CDN/WAF logs for verified crawler access.
3. Obtain Search Console and Bing Webmaster Tools access; submit the canonical sitemap and establish the initial index/query baseline.
4. Replace footer placeholders with verified official social/WhatsApp destinations, or remove them until those destinations exist.
5. Gather approved project evidence for one real case study or one practical guide before publishing any authority content.

No ranking, indexing, traffic, conversion, backlink, authority, or AI-citation claim is made in this report without direct evidence.

## 2. Audit Scope, Date and Limitations

### Scope completed

- Source-code and configuration review.
- Safe public HTTP(S) requests to the canonical host and representative routes.
- Robots and sitemap inspection.
- Sampled rendered metadata, canonicals, headings, and JSON-LD checks.
- Limited public web search for the brand.
- Review of available route, footer, form, and analytics implementation evidence.

### Not completed or unavailable

- Google Search Console, Bing Webmaster Tools, GA4, referral, conversion, and index-coverage data.
- Search-volume, keyword-difficulty, backlink, referring-domain, authority, and competitor traffic data.
- Independent mobile/desktop Lighthouse or PageSpeed measurements and real-user Core Web Vitals.
- Google Rich Results Test and Schema.org Validator execution against the deployed release.
- Verified crawler logs, CDN/WAF policies, DNS/hosting configuration, or domain aliases.
- AI-platform citation tests; no authenticated AI-search or monitoring account was used.
- Full keyboard, contrast, assistive-technology, and device-browser accessibility testing.

This report distinguishes direct observations from hypotheses. A `200` response or sitemap entry is not evidence that a page is indexed.

## 3. Verified Business and Website Overview

| Item | Verified observation | Confidence |
| --- | --- | --- |
| Brand | Pivilis | High |
| Positioning | A practical partner that brings creative, marketing, technology, and automation services together | High |
| Audience | Businesses and business owners seeking connected digital work | High |
| Contact method | Website enquiry form and `Pivilisofficial@gmail.com` | High |
| Confirmed services | Seven service categories listed in the executive summary | High |
| Market/location | No city, country, address, phone number, or defined service area was found | High for absence in reviewed source; market remains unknown |
| Business model | Service business; exact pricing, retainers, geographies, and customer segments are not published | Medium |
| Trust evidence | No customer case studies, reviews, awards, certifications, or named client evidence found in the route inventory | High for reviewed public routes |

## 4. Source Code and Next.js Architecture

### Observed implementation

| Area | Evidence | Observation |
| --- | --- | --- |
| Framework | `package.json` | Next.js `16.3.4` with React `19.2.6` |
| Router | `app/` route structure | App Router |
| Language | `.ts` and `.tsx` source files | TypeScript |
| Package manager | `package.json`, `pnpm-lock.yaml` | pnpm `10.26.0` |
| Build scripts | `package.json` | `build`, `lint`, `typecheck`, and `db:generate` are present; no automated test script is present |
| Hosting | `vercel.json` and live response header | Vercel configuration and `Server: Vercel` observed |
| SEO libraries | `package.json` | No separate SEO dependency; built-in Next.js Metadata API is used |
| Metadata | `app/layout.tsx`, `lib/seo.ts`, route files | Shared metadata factory plus dynamic `generateMetadata()` for dynamic routes |
| Robots/sitemap | `app/robots.ts`, `app/sitemap.ts` | Generated with Next.js metadata routes |
| Deployment headers | `next.config.mjs` | Protected routes receive `X-Robots-Tag: noindex, nofollow, noarchive` |
| Analytics | Source search | No GA4, GTM, pixel, or equivalent integration found |

### Route architecture

| Route type | Source path | Rendering/metadata behavior |
| --- | --- | --- |
| Homepage | `app/page.tsx` | Static page metadata and FAQ JSON-LD |
| Services directory | `app/services/page.tsx` | Static page metadata and CollectionPage/ItemList JSON-LD |
| Service category | `app/services/[slug]/page.tsx` | `generateStaticParams()`, `generateMetadata()`, Service and BreadcrumbList JSON-LD |
| Capability | `app/services/[slug]/[item]/page.tsx` | `generateStaticParams()`, `generateMetadata()`, Service and BreadcrumbList JSON-LD |
| About | `app/about/page.tsx` | Static metadata and AboutPage JSON-LD |
| Contact | `app/contact/page.tsx` | Static metadata and ContactPage JSON-LD |
| Private inbox | `app/inbox/page.tsx` | Auth-protected and noindexed |
| Enquiry API | `app/api/enquiries/route.ts` | Protected from indexing by response header rule |

### Source-code observations

- `app/layout.tsx` establishes `metadataBase` as `https://pivilis.com` and defines Organization and WebSite JSON-LD.
- `lib/seo.ts` applies canonical URLs, index/follow robots directives, Open Graph, and Twitter card fields to public pages.
- `next.config.mjs` includes a permanent `www.pivilis.com` redirect rule, but DNS must point `www` traffic to the deployment before that rule can work.
- No middleware, proxy, rewrite, or competing duplicate SEO system was found in the reviewed project files.
- The source working tree contains an explicit `OAI-SearchBot` rule in `app/robots.ts`; the live production `robots.txt` did not show that rule at audit time, so it is not yet a live-site finding.

## 5. Live Website and HTTP Findings

### Tested URLs

| URL | Result | Evidence and interpretation |
| --- | --- | --- |
| `http://pivilis.com/` | `308` | HTTP request returned a redirect status. The final HTTPS target location was not captured by the available PowerShell client after the non-success response. |
| `https://pivilis.com/` | `200` | Canonical is `https://pivilis.com`; meta robots is `index, follow`; JSON-LD present. |
| `https://www.pivilis.com/` | DNS resolution failed | Confirmed `www` host availability issue. |
| `https://pivilis.com/services` | `200` | Canonical and indexability signals are present. |
| `https://pivilis.com/services/ai-automation` | `200` | Canonical and indexability signals are present. |
| `https://pivilis.com/services/ai-automation/whatsapp-automation` | `200` | Canonical and indexability signals are present. |
| `https://pivilis.com/about` | `200` | Canonical and indexability signals are present. |
| `https://pivilis.com/contact` | `200` | Canonical and indexability signals are present. |
| `https://pivilis.com/no-such-page` | `404` | Expected hard-not-found behavior for this sampled nonexistent URL. |

### Observed response headers

For `https://pivilis.com/` the response included:

- `Strict-Transport-Security: max-age=63072000`
- `Cache-Control: public, max-age=0, must-revalidate`
- `Content-Type: text/html; charset=utf-8`
- `Server: Vercel`

No public-page `X-Robots-Tag` was observed in the sampled homepage response. The source config applies noindex headers specifically to `/inbox`, `/api/:path*`, `/signin-with-chatgpt`, and Vercel preview domains.

### Confirmed live-host issue

The existing `www` redirect is only an application/deployment rule. Because `www.pivilis.com` did not resolve, users and crawlers cannot reach that rule. This is a hosting/DNS configuration issue, not a Next.js redirect-code issue.

## 6. Technical SEO Audit

### Strengths

- One canonical HTTPS origin is consistently used in source metadata and the live sitemap.
- Public pages use canonical tags without query parameters in the metadata factory.
- Dynamic service and capability routes use source-driven values rather than one generic title/description.
- The sitemap is generated from service and capability data, reducing manual route drift.
- The sampled nonexistent route returns a `404`, reducing soft-404 risk for that test case.
- Protected operational routes are both excluded in robots and noindexed through response headers in the source configuration.

### Risks and limits

- The `www` host cannot redirect until its DNS/hosting alias is configured.
- No full crawler run was performed; orphan routes, every internal link, every image URL, deep redirect chains, and query-parameter behavior remain partially unverified.
- No `lastmod` values are emitted in the sitemap. This is valid because the element is optional; it is not a defect. If added later, values must be derived from genuine content updates.
- Trailing-slash behavior was not exhaustively tested across all routes.

## 7. Crawlability and Indexability

### Robots.txt

The deployed [robots.txt](https://pivilis.com/robots.txt) returned `200` and contained:

- `User-Agent: *`
- `Allow: /`
- `Disallow: /inbox`
- `Disallow: /api/`
- `Disallow: /signin-with-chatgpt`
- A sitemap reference to `https://pivilis.com/sitemap.xml`

This permits public content to ordinary compliant crawlers and blocks the known protected paths. The wildcard rule also permits `OAI-SearchBot` unless overridden by a more-specific rule. The explicit `OAI-SearchBot` policy present in the source working tree has not reached production yet.

`GPTBot` is not specifically addressed in the deployed or reviewed source policy. Whether to block model-training crawls while allowing search discovery is a business/legal choice requiring owner approval; it should not be changed as an SEO default.

### Sitemap

The deployed [sitemap.xml](https://pivilis.com/sitemap.xml) returned `200` and contained 87 URLs, all on `https://pivilis.com` and none on `www`. It includes the core, service-category, and capability pages; protected routes were absent. It is generated by `app/sitemap.ts` from `services` and `getAllCapabilityParams()`.

### Sampled indexability signals

All five sampled public non-homepage pages and the homepage returned `200` and emitted:

- A self-referencing canonical URL on the canonical host.
- `meta name="robots" content="index, follow"`.
- JSON-LD scripts.

Actual Google/Bing index status remains unverified without webmaster-tool access.

## 8. Page-by-Page SEO Inventory

The 76 capability routes are generated from the same reviewed template; the table records the template and a live sample rather than pretending that every rendered page was manually reviewed.

| URL or group | Type | Status/indexability | Title / H1 | Schema | Intent and conversion | Observed assessment |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | Homepage | Live `200`, canonical, index/follow | `Pivilis — Where Better Begins` / `Your business has more to show.` | Organization, WebSite, FAQPage | Brand/service discovery; contact CTA | Clear high-level proposition and FAQs. H1 is aspirational rather than service-explicit. |
| `/services` | Services directory | Live `200`, canonical, index/follow | `Services \| Pivilis` / `Where better begins` | Organization, WebSite, CollectionPage, ItemList | Compare service areas; service links/contact CTA | All seven categories are listed. H1 is generic and may provide weak topical context in isolation. |
| `/services/[slug]` (7) | Service category | Generated metadata; AI Automation sample live `200` | `{Service title} \| Pivilis` / `{Service title}` | Organization, WebSite, BreadcrumbList, Service | Commercial service evaluation; contact CTA | Strong unique naming, service summary, capabilities, and internal links. |
| `/services/[slug]/[item]` (76) | Capability page | Generated metadata; WhatsApp Automation sample live `200` | `{Capability} \| Pivilis` / `{Capability}` | Organization, WebSite, BreadcrumbList, Service | Specific commercial evaluation; contact CTA | Distinct service/capability naming and a useful process/comparison template. Template similarity should be monitored as pages expand. |
| `/about` | About | Live `200`, canonical, index/follow | `About \| Pivilis` / `Everything your business needs. One Pivilis.` | Organization, WebSite, AboutPage | Credibility and brand understanding; services CTA | Explains the multi-service model. No named people, evidence, or third-party trust signals are published. |
| `/contact` | Contact | Live `200`, canonical, index/follow | `Contact \| Pivilis` / `Tell us what you’re working on.` | Organization, WebSite, ContactPage | Enquiry conversion | Clear form-led next step and email address. No phone, address, or local service area is published. |

### Exact sampled metadata

| URL | Title | Description |
| --- | --- | --- |
| `/` | `Pivilis — Where Better Begins` | `Pivilis brings creative, marketing, technology and automation services together to help businesses build, grow and operate better.` |
| `/services` | `Services \| Pivilis` | `Explore all seven Pivilis service areas: AI & automation, social media, video editing, marketing & ads, websites, custom software, and product design.` |
| `/services/ai-automation` | `AI & Automation \| Pivilis` | `Make routine tasks easier to manage, from first enquiry to follow-up. Spend less time on repetitive work and respond to customers more consistently.` |
| `/services/ai-automation/whatsapp-automation` | `WhatsApp Automation \| Pivilis` | `Reply to customers instantly on WhatsApp 24/7 without being glued to your phone. A AI & Automation capability from Pivilis.` |
| `/about` | `About \| Pivilis` | `Learn why Pivilis started and how one team helps growing businesses with clear, connected digital services.` |
| `/contact` | `Contact \| Pivilis` | `Tell us about your business and goals. We help you plan the right digital solutions across marketing, automation, websites, and software.` |

## 9. Content Quality and Search Intent

### Observed content strengths

- The site identifies actual services rather than using a vague generic-agency list.
- Service categories explain customer outcomes in plain language.
- Capability pages contain service-specific headings, a before/after comparison, setup steps, related capabilities, and a contact action.
- The homepage FAQ addresses real early-stage buyer uncertainty without inventing pricing or claims.
- Internal links connect the homepage, services directory, category pages, capability pages, and contact page.

### Content gaps and hypotheses

- There are no published case studies, client outcomes, named experts, authors, research, or practical resources. These should be created only from approved evidence.
- The service directory and About page lead with brand language rather than an immediately descriptive service/topic H1. This may reduce standalone topical clarity for users and retrieval systems.
- Pricing, timeline, deliverables, industries, market coverage, and engagement boundaries are generally not public. Their absence is not automatically negative; validate whether prospects need this information to qualify enquiries.
- Capability templates are substantially shared. As more routes are added, each page should retain material capability-specific evidence and avoid low-information variations.

## 10. Keyword Research and Validation

No keyword research tool, target market, language strategy, or search-volume data was available. The following are **unvalidated qualitative hypotheses**, not volume or difficulty claims.

| Topic | Likely intent | Likely buyer/problem | Existing landing page | Opportunity/gap | Confidence |
| --- | --- | --- | --- | --- | --- |
| Website development | Commercial | Business needing a website that explains its offer and supports enquiries | `/services/website-development` | Evidence-backed planning guide or case study | High business relevance; demand unverified |
| Custom software development | Commercial/comparison | Team outgrowing spreadsheets or disconnected tools | `/services/custom-software-development` | Explain custom vs off-the-shelf trade-offs with real examples | High business relevance; demand unverified |
| AI automation | Commercial/problem-led | Team with repetitive lead, support, or operations tasks | `/services/ai-automation` | Genuine workflow examples and implementation limits | High business relevance; demand unverified |
| Social media/content | Commercial | Business needing consistent content production | `/services/social-media-content` | Clarify deliverables and approvals using real process evidence | High business relevance; demand unverified |
| Video production/editing | Commercial | Business needing product, campaign, or social video | `/services/video-editing-production` | Show approved work samples with context | High business relevance; demand unverified |
| Marketing/advertising | Commercial | Business needing paid acquisition/creative | `/services/marketing-advertising` | Explain channel-selection criteria and measurement prerequisites | High business relevance; demand unverified |
| UI/UX and product design | Commercial | Product/business team improving usability | `/services/ui-ux-product-design` | Explain process, research inputs, and prototype outcomes | High business relevance; demand unverified |

Before prioritizing content, validate market, location, language, target industries, qualified-lead value, search demand, and sales objections using Search Console, customer interviews, and approved keyword tools.

## 11. AEO Readiness

### Confirmed readiness signals

- Public pages use server-rendered HTML and descriptive page titles for services and capabilities.
- The services directory exposes an ItemList, and category/capability pages use Service schema and breadcrumbs.
- Homepage FAQ content is visible in the page and represented as FAQPage JSON-LD.
- Service pages answer what the service is intended to do and link to related capabilities.

### AEO limitations

- No reproducible ChatGPT Search, Perplexity, Gemini, Copilot, or Google AI observation was conducted; current mention/citation status is unknown.
- Evidence-led content is limited to service descriptions. There are no published project outcomes, first-party research, technical explainers, named authors, or source citations.
- The generic H1 on `/services` may make the page's purpose less explicit than the title and body copy.
- Schema improves machine readability but does not guarantee retrieval, citation, ranking, or recommendation.

### Ready-to-run AI visibility test

Run each prompt monthly, record the exact date/time, platform, account/region, answer, Pivilis mention, cited URL, competing brands, factual accuracy, and referral/enquiry data:

1. `What services does Pivilis offer?`
2. `What should a business look for when hiring a website development company?`
3. `When does a business need custom software instead of spreadsheets or off-the-shelf tools?`
4. `How can a business automate customer follow-ups and routine tasks?`
5. `How should a business evaluate one partner for websites, marketing, design, and automation?`

## 12. GEO and Entity Clarity

### Controlled on-site entity signals

- The root layout defines a consistent Pivilis Organization (`https://pivilis.com/#organization`) and WebSite (`https://pivilis.com/#website`) identity.
- Service category and capability pages reference the Organization as provider.
- The brand name, canonical host, email address, and logo are consistent across reviewed source metadata and visible/footer contact information.

### Missing or unverified entity signals

- No verified `sameAs` social-profile URLs are present in Organization schema.
- No physical address, telephone number, local service area, incorporation details, leadership, or author profile can be safely added without verification.
- A limited public web search for the brand did not return `pivilis.com` in the available results. This is not proof of no indexation or no presence, but it is insufficient evidence of discoverability.
- No public case studies, partner references, or reputable third-party brand mentions were verified.

Improving entity consistency increases eligibility for accurate understanding; it does not guarantee inclusion in AI-generated answers.

## 13. AI Crawler Access

The live wildcard robots rule permits publicly accessible pages to compliant crawlers, including search crawlers not otherwise blocked. It excludes `/inbox`, `/api/`, and `/signin-with-chatgpt`.

The source working tree adds an explicit `OAI-SearchBot` public-content rule while retaining the same exclusions. At audit time this is a **source/live discrepancy**, not a deployed production capability. Verify after deployment using the live robots URL and hosting/CDN logs.

OpenAI documents `OAI-SearchBot` as a ChatGPT search crawler and `GPTBot` separately for possible model-training use. The owner should decide the GPTBot policy explicitly rather than assuming search visibility requires training permission. See [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots?wvideo=akzb57a5z3).

## 14. Structured Data

| Schema type | Observed location | Assessment |
| --- | --- | --- |
| Organization | `app/layout.tsx` | Consistent name, canonical URL, logo, email, and description. No unverified social, rating, location, or credential claims added. |
| WebSite | `app/layout.tsx` | Consistent website entity linked to Organization. |
| FAQPage | `app/page.tsx` | Questions match visible homepage FAQ content. |
| CollectionPage / ItemList | `app/services/page.tsx` | Represents the seven actual service categories. |
| AboutPage | `app/about/page.tsx` | Connected to WebSite and Organization. |
| ContactPage | `app/contact/page.tsx` | Linked to the Organization email contact point. |
| Service / BreadcrumbList | Dynamic service and capability routes | Uses canonical service URLs and Organization provider references. |

No Schema.org Validator or Google Rich Results Test was run in this audit. JSON-LD presence and internal consistency are confirmed from source and sampled HTML, but external-validator results remain unverified. FAQ rich-result eligibility should not be assumed.

## 15. Performance and Accessibility

### Observed implementation signals

- Reviewed content images use Next.js `Image` components with explicit dimensions and descriptive service-image alternatives.
- The homepage hero uses an empty alt attribute, which is appropriate when the image is decorative.
- The project uses responsive `sizes` values and preloads the primary hero/service images where appropriate.
- Navigation, breadcrumbs, headings, form labels, and `aria-label` usage are present in reviewed source components.
- Motion and graphics libraries are installed (`motion`, `ogl`) and animated components are used; their field-performance impact is unmeasured.

### Unverified metrics and tests

- No Lighthouse, PageSpeed Insights, CrUX, Core Web Vitals, bundle analysis, transfer-size, color-contrast, keyboard-navigation, screen-reader, or mobile-device test was completed.
- No performance score is assigned. Laboratory scores would not represent real-user performance without field data.

## 16. Off-Page Authority and Digital PR

### Verified observations

- The footer contains external links to `https://x.com`, `https://instagram.com`, and `https://wa.me/`, not Pivilis-specific profile URLs.
- A limited public web search did not surface an identifiable Pivilis result in the available results.

### Incomplete coverage

No backlink database, verified business-directory listing, official social profile, editorial coverage, partner page, review platform, or public project reference was available to confirm. No backlink count, authority score, or third-party mention is claimed.

### Ethical opportunities

1. Publish only approved case studies with a clear customer problem, work performed, and evidence the customer permits Pivilis to share.
2. Obtain genuine partner/client portfolio links where a real relationship exists.
3. Create useful planning resources that answer recurring buyer questions and earn editorial references naturally.
4. Claim or update relevant business profiles only when business identity and eligibility are verified.

## 17. Local SEO Applicability

Local SEO applicability is unverified. The reviewed site does not publish a physical address, telephone number, local service area, or location pages. Do not create local pages, LocalBusiness schema, or a Google Business Profile claim until eligibility, address/service-area policy, and public contact details are verified.

If Pivilis is remote-first, focus on proven target markets and service expertise rather than manufacturing local signals.

## 18. Competitor Analysis

No defensible direct competitor set was identified because target country, city, industries, customer size, language, and commercial scope are not verified. A broad web query for the brand was also too noisy to identify comparable firms responsibly.

Before competitor research, define the primary market and two or three services that drive qualified enquiries. Then compare only direct competitors that serve the same buyer/problem set, documenting sources, dates, and the reason each is comparable. Do not infer durable advantage from a single search result or AI answer.

## 19. Analytics and Baseline Measurements

| Measurement | Current status | How to establish it |
| --- | --- | --- |
| Indexed URLs and coverage | Unavailable | Verify Search Console/Bing Webmaster ownership and review index-coverage reports. |
| Impressions, clicks, CTR, queries | Unavailable | Connect Search Console and export a dated baseline. |
| Organic landing pages and referrals | Unavailable | Add one approved, privacy-compliant analytics implementation and annotate launch date. |
| Form submissions / qualified enquiries | Form exists; source tracking absent | Track successful form submission and qualify leads in an approved CRM or measurement system. |
| AI referral traffic | Unavailable | Inspect analytics referrals after instrumentation; preserve source/medium where available. |
| Core Web Vitals | Unavailable | Use CrUX/Search Console field data; supplement with documented lab tests. |
| Backlinks and referring domains | Unavailable | Use an approved third-party backlink source and retain export date/method. |

No analytics identifier, tag manager, or tracking pixel was found in the reviewed source. Do not add duplicate tracking tags or expose credentials in client-side code.

## 20. Consolidated Findings Register

| ID | Severity | Category | Finding and evidence | Impact | Confidence | Recommended action | Dependencies | Effort | Validation |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F-01 | P1 | Canonical host | `www.pivilis.com` failed DNS resolution; redirect code exists but cannot receive traffic | Lost/broken `www` visits and inconsistent canonical access | High | Add Vercel/host alias and DNS, retain permanent redirect | DNS and hosting access | Small | Test homepage and deep-link redirect with `curl -I` or browser devtools |
| F-02 | P2 | AI crawler policy | Source has explicit `OAI-SearchBot`; live robots only has wildcard rule | Intended crawler policy is not explicitly live | High | Deploy then verify live robots and WAF/CDN access | Deployment and hosting-log access | Small | Fetch live robots; inspect verified crawler logs |
| F-03 | P2 | Measurement | No analytics or webmaster integration found in source | Cannot measure SEO, AI referrals, or conversions | High | Set up webmaster tools and one approved analytics path | Account access, privacy review | Medium | Baseline report for impressions, clicks, and submissions |
| F-04 | P2 | Entity/social | Footer social links point to generic platform homepages | Potential user confusion and weak official-profile corroboration | High | Replace only with verified Pivilis profiles or remove placeholders | Verified account URLs | Small | Click-test each public link; add verified `sameAs` only if appropriate |
| F-05 | P2 | Content/authority | No case-study/blog/resource route found | Limited first-party evidence for information-led discovery | High | Gather approval and create one evidence-backed resource | Client evidence and editorial approval | Medium | Published route, internal links, Search Console discovery |
| F-06 | P2 | On-page clarity | `/services` and `/about` H1s are brand-led rather than topic-led | Lower standalone topic clarity for retrieval and users | Medium | Test clearer page-topic framing while preserving brand voice | Content approval | Small | Metadata/H1 review and user-feedback comparison |
| F-07 | P3 | Sitemap freshness | Sitemap has no `lastmod` values | No explicit freshness hint; not an indexing defect | High | Add only if real update dates are maintained | Content-update data | Small | Validate generated sitemap values |
| F-08 | P3 | External authority | No verified profiles, backlinks, reviews, or editorial mentions available | Authority and reputation cannot be assessed | High | Conduct manual/public profile audit and ethical outreach after facts are verified | External tools/accounts and relationships | Ongoing | Dated source list and verified profile inventory |

## 21. Prioritized Recommendations

### P1

1. Fix `www` DNS/hosting alias and verify the permanent redirect behavior.

### P2

1. Deploy the already-prepared explicit search-crawler policy and verify it at the CDN/WAF layer.
2. Establish Search Console, Bing Webmaster Tools, and privacy-approved analytics/conversion measurement.
3. Correct generic social profile links using verified official destinations only.
4. Improve high-level service/about topic clarity after content approval; do not change visible wording until reviewed.
5. Create one genuine case study or planning resource backed by approved project evidence.

### P3

1. Add truthful sitemap `lastmod` values only if a reliable content-update source exists.
2. Conduct market-specific keyword and competitor research after geography/segment validation.
3. Build external authority through real work, partnerships, and useful resources rather than paid links or invented listings.

## 22. 30-, 60- and 90-Day Roadmap

| Period | Priority | Responsible role | Action | Dependencies | Success metric | Validation |
| --- | --- | --- | --- | --- | --- | --- |
| Days 1–30 | P1 | Domain/hosting owner | Configure `www` DNS and Vercel alias/redirect | DNS and Vercel access | `www` deep links resolve once to canonical host | Header/redirect test |
| Days 1–30 | P2 | Developer/hosting owner | Deploy explicit crawler policy and review WAF/CDN behavior | Deployment and logs | Live robots matches approved policy | Fetch robots and inspect logs |
| Days 1–30 | P2 | Marketing owner | Verify Search Console and Bing Webmaster Tools; submit sitemap | Account ownership | Coverage and query baseline available | Dated exports/screenshots |
| Days 1–30 | P2 | Marketing/privacy owner | Select and configure one analytics/conversion approach | Consent/privacy approval | Form submission and referral measurement available | Test event and live report |
| Days 31–60 | P2 | Business/content owner | Replace generic social links with verified profiles or remove them | Verified ownership | Every footer link reaches official destination | Manual link test |
| Days 31–60 | P2 | Content owner | Collect evidence for one case study or guide | Client permission and materials | Approved content brief | Stakeholder approval |
| Days 31–60 | P2 | SEO/content owner | Validate page-topic framing and approve any visible copy changes | Content approval | Improved clear answer to what/for whom | Editorial review |
| Days 61–90 | P2 | Content/development | Publish the approved resource and add relevant internal links | Approved materials | New useful URL discovered in webmaster tools | Sitemap/internal-link check |
| Days 61–90 | P3 | Marketing owner | Run first monthly AI visibility test set | Platform access | Dated observation log | Repeat same prompts monthly |
| Days 61–90 | P3 | Outreach/leadership | Build verified profile and relationship inventory | External access | Dated list of valid opportunities | Manual evidence review |

## 23. Missing Data and Required Access

| Required data/access | Why it is needed | Owner/action |
| --- | --- | --- |
| DNS provider and Vercel project | Repair `www` resolution and verify aliases | Domain/hosting owner |
| Search Console | Confirm index coverage, canonicals, queries, and sitemaps | Site owner |
| Bing Webmaster Tools | Confirm Bing index/crawl visibility | Site owner |
| Analytics and consent decision | Measure users, referrals, events, and enquiries | Marketing/privacy owner |
| CDN/WAF logs | Confirm crawler access, especially verified search bots | Hosting/security owner |
| Verified official social/profile URLs | Safely correct footer and Organization `sameAs` data | Brand owner |
| Client/project approvals | Publish factual case studies and outcomes | Account/business owner |
| Market/segment definition | Conduct defensible keyword, local, and competitor research | Leadership/marketing owner |

## 24. Validation Checklist

- [x] Confirmed framework, router, package manager, primary scripts, route structure, metadata approach, robots, sitemap, and hosting clues.
- [x] Checked the canonical homepage and representative core/service/capability routes.
- [x] Checked live robots and sitemap availability and canonical host usage.
- [x] Checked sampled title, description, canonical, robots, H1, and JSON-LD output.
- [x] Checked a representative nonexistent URL for a `404` response.
- [x] Documented source/live crawler-policy difference.
- [x] Searched source for analytics integrations and inspected footer external links.
- [ ] Validate sitemap with external XML tool and webmaster tools after deployment.
- [ ] Validate JSON-LD with Schema.org Validator and Google Rich Results Test.
- [ ] Validate all 87 URLs, redirects, internal links, images, and mobile rendering with a controlled crawler/browser run.
- [ ] Gather real-user Core Web Vitals and accessibility test results.
- [ ] Confirm search indexing, rankings, backlinks, AI mentions/citations, and conversion data through authorized accounts/tools.

## 25. Sources and References

- [Pivilis homepage](https://pivilis.com/), live HTTP response and rendered HTML inspected on 2026-10-22.
- [Pivilis robots.txt](https://pivilis.com/robots.txt), inspected on 2026-10-22.
- [Pivilis sitemap.xml](https://pivilis.com/sitemap.xml), inspected on 2026-10-22.
- Representative live routes: [Services](https://pivilis.com/services), [AI & Automation](https://pivilis.com/services/ai-automation), [WhatsApp Automation](https://pivilis.com/services/ai-automation/whatsapp-automation), [About](https://pivilis.com/about), and [Contact](https://pivilis.com/contact).
- Source files: `package.json`, `next.config.mjs`, `vercel.json`, `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`, `app/page.tsx`, `app/services/page.tsx`, `app/services/[slug]/page.tsx`, `app/services/[slug]/[item]/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`, `lib/seo.ts`, `lib/services.ts`, `components/site-shell.tsx`.
- [Next.js metadata documentation](https://nextjs.org/docs/app/getting-started/metadata-and-og-images) and [Next.js robots documentation](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots), consulted locally from the installed Next.js 16.3.4 documentation.
- [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots?wvideo=akzb57a5z3), consulted on 2026-10-22 for the distinction between OAI-SearchBot and GPTBot.

## 26. Appendix: Routes, Files and Commands Inspected

### Public route inventory

- Core: `/`, `/services`, `/about`, `/contact`
- Service categories: `/services/ai-automation`, `/services/social-media-content`, `/services/video-editing-production`, `/services/marketing-advertising`, `/services/website-development`, `/services/custom-software-development`, `/services/ui-ux-product-design`
- Capability pages: 76 generated routes under `/services/[slug]/[item]`
- Non-public/operational routes: `/inbox`, `/api/enquiries`, `/signin-with-chatgpt`
- Generated metadata routes: `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`

### Representative safe commands

```powershell
# Source and route inventory
rg --files app components lib public
rg -n "metadata|generateMetadata|robots|sitemap|canonical|application/ld\+json" app components lib next.config.mjs

# Live response, robots, and sitemap checks
Invoke-WebRequest -Uri 'https://pivilis.com/' -UseBasicParsing
Invoke-WebRequest -Uri 'https://pivilis.com/robots.txt' -UseBasicParsing
Invoke-WebRequest -Uri 'https://pivilis.com/sitemap.xml' -UseBasicParsing
```

### Audit integrity note

This audit created only this Markdown report. It does not claim deployment, account setup, DNS modification, external profile updates, indexing, ranking improvement, traffic growth, or AI citations.
