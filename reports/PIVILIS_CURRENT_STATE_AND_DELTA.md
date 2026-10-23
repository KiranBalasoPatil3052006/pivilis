# Pivilis Current State and Delta

**Session date:** 2026-10-23 (Asia/Kolkata)  
**Baseline compared:** `PIVILIS_VISIBILITY_AUDIT.md` and the existing `reports/` planning set.

## Snapshot

| Area | Previous report claim | Current repository evidence | Status |
| --- | --- | --- | --- |
| Framework | Next.js App Router + TypeScript | `package.json` still specifies Next.js 16.3.4; `app/` routing remains in place | CONFIRMED |
| Canonical/metadata | Built-in Metadata API and shared canonical factory | `app/layout.tsx`, `lib/seo.ts`, and dynamic service metadata remain present | CONFIRMED |
| Sitemap | 87 URLs at prior live check | `app/sitemap.ts` still combines 4 core routes, 7 service categories, and capability params | CONFIRMED in source; live count not rechecked |
| Robots | Source had explicit OAI-SearchBot; live file previously did not | `app/robots.ts` contains the staged explicit OAI-SearchBot public rule and private-path exclusions | IMPLEMENTED LOCALLY; production status UNKNOWN |
| `www` issue | `www.pivilis.com` previously failed DNS resolution | Redirect source rule remains in `next.config.mjs`; no DNS/hosting evidence exists in repository | BLOCKED externally; current live state UNKNOWN |
| Analytics | None found | Source search found no GA4, GTM, pixel, or configured analytics implementation | CONFIRMED |
| Social links | Generic platform destinations | Footer still links to generic X, Instagram, and WhatsApp URLs | CONFIRMED; no change made because official URLs are unknown and UI content must remain unchanged |
| Priority services | AI Automation, Website Development, Video Editing & Production | All three service slugs remain in `lib/services.ts` | CONFIRMED |
| Public evidence/case studies | No verified evidence routes | No new case-study or resource route found in current source inventory | CONFIRMED |

## Working-tree assessment

- The index contains one non-report source change: `app/robots.ts` adds the OAI-SearchBot rule.
- The index also contains the audit and planning artifacts from the previous stages.
- No staged or unstaged change was reverted, overwritten, or deployed in this session.
- No UI content, visual layout, forms, metadata, structured data, routes, redirects, or customer-data handling was changed in this session.

## Checks performed

| Check | Result | Evidence |
| --- | --- | --- |
| Staged diff review | Completed | `git diff --cached` |
| Current robots/sitemap/redirect source review | Completed | `app/robots.ts`, `app/sitemap.ts`, `next.config.mjs` |
| Metadata/schema source review | Completed | `app/layout.tsx`, dynamic service/capability page references, `lib/seo.ts` |
| Analytics/social source search | Completed | No analytics implementation found; generic footer links remain |
| Local type/lint/build validation | Passed | Next type generation, `tsc --noEmit`, ESLint, and Next.js production build completed; 93 routes generated |
| Live HTTP/DNS revalidation | Not performed | Execution connector quota previously rejected the safe request; no workaround attempted |
| Search Console/Bing/analytics data | Unavailable | No authorized account access in the repository/environment |

## Delta conclusions

1. **RESOLVED locally:** The previous source-side crawler-policy recommendation is present in staged `app/robots.ts`.
2. **NOT VERIFIED LIVE:** The same crawler policy has not been verified at `https://pivilis.com/robots.txt`; a local source change is not a deployment.
3. **BLOCKED externally:** `www` DNS/hosting alias, webmaster data, analytics configuration, official social URLs, local-profile eligibility, and case-study evidence require owner access or facts.
4. **NO SAFE ADDITIONAL CODE CHANGE:** Removing generic social links would alter UI content, and adding local/analytics/schema facts would require unverified business details or consent decisions.

## Required next verification

After deployment and external access are available, test all four root-host variants plus priority-service deep URLs, fetch live robots/sitemap, inspect Search Console/Bing reports, and validate non-sensitive analytics events. Record actual production responses before marking any external issue as resolved.
