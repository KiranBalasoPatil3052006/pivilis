# Pivilis Entity and GEO Plan

## Current entity baseline

| Signal | State | Evidence | Action |
| --- | --- | --- | --- |
| Brand name | Confirmed | Pivilis used consistently in source metadata and schema | Preserve exact name |
| Canonical website | Confirmed | `https://pivilis.com` in metadata and sitemap | Resolve `www` alias externally |
| Organization/WebSite IDs | Confirmed | Root JSON-LD uses stable identifiers | Preserve; avoid duplicate entities |
| Email | Present | Visible contact email and Organization schema | Confirm monitored business contact |
| Salem location | Owner-supplied fixed requirement | Not currently published in reviewed UI/schema | Verify eligible representation before visible/schema change |
| Official social profiles | Unknown | Footer points to generic platform homes | Obtain verified URLs before adding `sameAs` |
| Physical address/phone | Unknown | Not in reviewed public routes | Do not invent or add |
| Case studies/external mentions | Unknown | None verified in audit | Gather permission and sources |

## Entity actions

1. Maintain a single Organization identity anchored to the canonical domain.
2. Add only verified official profile URLs to footer and `sameAs`; do not use search-result matches or personal accounts.
3. Align future business profile, directory, and portfolio descriptions with the exact Pivilis name, website, priority services, contact details, and truthful local/service-area facts.
4. Attach each future case study to real evidence, publication date, responsible reviewer, and canonical service page.
5. Use JSON-LD to describe visible content only. Google says structured data must describe the page it appears on and should not be added for non-visible information. See [Google structured data guidance](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data).

## GEO quality checklist

- Is the service definition clear without reading a navigation menu?
- Does the page distinguish Pivilis's real scope from adjacent but unprovided services?
- Are claims traceable to visible evidence, a customer-approved project, or a cited source?
- Do text, imagery, metadata, and structured data describe the same thing?
- Can an AI answer quote or summarize the page without inventing qualifications or outcomes?

## Measurement

Use Bing Webmaster Tools AI Performance where available to review cited URLs, grounding-query samples, and trends. Treat citations as observations rather than rank or authority metrics. Use a separate repeatable manual log for other answer platforms.

## Owner decisions required

- Official social/profile URLs.
- Business contact details and whether any address is publicly suitable.
- Customer-visit/service-area operating facts and hours.
- Approved project evidence and public naming permissions.
- Whether Pivilis permits GPTBot training crawls separately from OAI-SearchBot discovery.

## 2026-10-23 implementation status

- **CONFIRMED:** Canonical Organization/WebSite identifiers and service-provider references remain in source.
- **NO ENTITY CHANGE:** No Salem address, phone number, `sameAs`, LocalBusiness property, profile URL, award, review, or credential was added because it is not verified visible business information.
- **BLOCKED:** The owner must provide approved official profile URLs and the public business facts appropriate for local/service-area representation.
