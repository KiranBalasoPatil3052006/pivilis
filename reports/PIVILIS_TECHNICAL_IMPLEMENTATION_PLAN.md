# Pivilis Technical Implementation Plan

## Current technical baseline

- Next.js App Router metadata, robots, sitemap, canonical URL factory, and JSON-LD are already implemented.
- Public source pages use metadata and service/capability pages use dynamic `generateMetadata()` and static params.
- Private inbox/API/sign-in routes are excluded through robots and source header configuration.
- The working tree contains an explicit OAI-SearchBot rule; production did not show it in the last live check.
- `www.pivilis.com` resolution is an external DNS/hosting issue.

## Implementation queue

| ID | Priority | Change | Risk/rollback | Dependency | Validation |
| --- | --- | --- | --- | --- | --- |
| T-01 | P1 | Add `www` hostname to hosting project and DNS, retain canonical redirect | External; rollback by reverting DNS/alias | Registrar/DNS/Vercel owner | `curl -I` root and deep paths show one permanent canonical redirect |
| T-02 | P2 | Deploy current explicit OAI-SearchBot robots policy | Low; revert source rule if policy changes | Deployment owner | Fetch live robots and inspect CDN/WAF logs |
| T-03 | P2 | Add approved analytics only after identifier/consent decision | Medium; avoid duplicate tags | Marketing/privacy owner | Test non-sensitive funnel events in debug and production |
| T-04 | P2 | Replace generic social links with verified URLs or remove them | Low | Verified account ownership | Link test and entity consistency review |
| T-05 | P3 | Add sitemap `lastmod` only from real content-update dates | Low | Reliable update source | Validate XML; spot-check dates |

## Explicit non-changes

- No bulk noindex, deletion, redirect migration, URL renaming, or service-page expansion is justified by the available evidence.
- No `llms.txt`, custom AI schema, artificial content chunking, or training-crawler restriction is proposed.
- No LocalBusiness/address markup is proposed until verified public facts exist.

## Validation suite after any code change

1. Run the installed Next.js type generation, TypeScript, ESLint, and production build.
2. Check representative homepage, priority service, priority capability, About, Contact, robots, sitemap, and 404 routes locally.
3. Inspect canonicals, robots meta, JSON-LD presence, and generated robots/sitemap output.
4. After deployment, repeat HTTP/DNS checks and validate external tool reports when account access exists.

## 2026-10-23 verification update

| Finding | Current status | Action this session | Remaining dependency |
| --- | --- | --- | --- |
| Canonical metadata, sitemap, and redirect source | CONFIRMED in source | Reviewed; no change justified | Live regression check after deployment |
| OAI-SearchBot rule | IMPLEMENTED LOCALLY | Retained staged `app/robots.ts` rule; no duplicate policy added | Deployment plus live robots/CDN verification |
| `www` hostname | BLOCKED | Confirmed repository redirect cannot repair DNS/hosting alias absence | Registrar/DNS and Vercel/hosting owner |
| Analytics | CONFIRMED absent in source | No identifier, tag, or consent-bypassing implementation added | Owner privacy/consent decision and approved configuration |
| Generic social destinations | CONFIRMED | No change; exact official URLs are not verified and UI content must remain unchanged | Owner-provided verified URLs or approval to remove |

**Local source change status:** No technical source change was made in this verification session. The existing staged robots rule was previously validated by a local Next.js build; production status remains unverified.

**2026-10-23 local validation:** Next.js route-type generation, TypeScript, ESLint, and the production build passed. The build generated 93 routes, including the static core pages, seven service categories, and generated capability pages.
