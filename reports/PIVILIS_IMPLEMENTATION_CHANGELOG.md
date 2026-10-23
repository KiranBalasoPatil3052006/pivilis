# Pivilis Growth-System Changelog

## 2026-10-23 — Planning artifacts created

### Added

- `reports/PIVILIS_BASELINE_AUDIT.md`
- `reports/PIVILIS_VISIBILITY_BASELINE.md`
- `reports/PIVILIS_SEARCH_OPPORTUNITY_MAP.md`
- `reports/PIVILIS_SERVICE_PAGE_SPECIFICATIONS.md`
- `reports/PIVILIS_CAPABILITY_PAGE_REVIEW.csv`
- `reports/PIVILIS_AEO_CONTENT_PLAN.md`
- `reports/PIVILIS_ENTITY_AND_GEO_PLAN.md`
- `reports/PIVILIS_LOCAL_SEO_PLAN.md`
- `reports/PIVILIS_TECHNICAL_IMPLEMENTATION_PLAN.md`
- `reports/PIVILIS_CONTENT_ROADMAP.md`
- `reports/PIVILIS_CONVERSION_PLAN.md`
- `reports/PIVILIS_90_DAY_ROADMAP.md`

### Purpose

Create evidence-based planning, measurement, and owner-decision artifacts for SEO, AEO, GEO, local eligibility, technical implementation, content, and conversion.

### No UI or production changes in this stage

- No user-facing page copy, styling, route, form, metadata, schema, analytics, DNS, hosting, or external account change was made in this growth-system reporting stage.
- The pre-existing working-tree `app/robots.ts` change was not altered in this stage.

### Open approvals

- DNS/hosting access for `www`.
- Search Console, Bing Webmaster Tools, analytics, and privacy/consent decisions.
- Business contact/service-area facts and local-profile eligibility.
- Official social profile URLs.
- Approved portfolio/case-study evidence.

## 2026-10-23 — Current-state verification session

### Finding

The staged source contains the explicit OAI-SearchBot rule and retains canonical, sitemap, and protected-route configuration. The latest available live evidence remains historical because a new safe HTTP/DNS request could not run after the execution connector quota rejection.

### Files changed

- Added `reports/PIVILIS_CURRENT_STATE_AND_DELTA.md`.
- Updated technical, service, AEO, entity/GEO, local, visibility, opportunity, conversion, and capability-review records.

### Change made

Recorded current source evidence, preserved all staged source work, and made no UI, production, analytics, local-profile, or customer-data change.

### Validation and deployment status

- Staged diff and relevant source files reviewed.
- Next.js route-type generation, TypeScript, ESLint, and production build passed locally; 93 routes were generated.
- Live recheck: not performed; connector quota unavailable.
- Deployment: not performed.
- Rollback: remove only the documentation additions if a report correction is required; no runtime behavior changed in this session.

## 2026-10-24 — Technical SEO, AEO, GEO, and external-visibility audit

### Files added

- `reports/PIVILIS_CURRENT_STATE_AUDIT.md`
- `reports/PIVILIS_TECHNICAL_SEO_FINDINGS.md`
- `reports/PIVILIS_EXTERNAL_QUESTION_MAP.csv`
- `reports/PIVILIS_SEARCH_DEMAND_AND_QUESTION_PRIORITIES.md`
- `reports/PIVILIS_AI_VISIBILITY_BASELINE.md`
- `reports/PIVILIS_CONTENT_CHANGE_RECOMMENDATIONS.md`

### Existing research preserved

- `reports/PIVILIS_EXTERNAL_QUESTION_BANK.md`
- `reports/PIVILIS_EXTERNAL_QUESTION_BANK.csv`
- `reports/PIVILIS_EXTERNAL_ENTITY_AUDIT.md`
- `reports/PIVILIS_EXTERNAL_VISIBILITY_ACTION_PLAN.md`
- `reports/PIVILIS_OWNER_CONFIRMATION_CHECKLIST.md`

### Findings addressed and implementation decision

- Revalidated the source and rendered local output for canonical URLs, metadata, robots, sitemap, structured data, public route status, and representative priority service routes.
- No new Group A defect was found. No source code, user-facing content, metadata, structured data, design, route, external profile, DNS, hosting, analytics, or deployment change was made.
- The existing source OAI-SearchBot rule was verified locally but was not edited. Any separate GPTBot policy remains an owner-preference decision.

### Tests performed

- The declared `pnpm` wrapper was attempted but refused before running project commands because its registry signature verification failed.
- Used existing installed local binaries instead: Next route-type generation, TypeScript no-emit check, ESLint, and production build all passed.
- Production build generated 93 application routes.
- Local HTTP smoke test: representative public routes, `robots.txt`, and `sitemap.xml` returned 200; an unknown URL returned 404.
- Local rendered checks: root and representative public/service pages produced expected apex canonicals and parseable JSON-LD; sitemap contained 87 unique apex URLs.

### Outstanding risks and approvals

- Live production, DNS, `www` host, Vercel, Search Console, Bing Webmaster Tools, analytics, Core Web Vitals, and external profiles were not accessed.
- Local-profile eligibility, public location, leadership, pricing, proof, social URLs, and international claims require owner confirmation.
- Deployment status: not performed. External publishing status: not performed.
