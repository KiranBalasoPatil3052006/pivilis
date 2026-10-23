# Priority Service Page Specifications

## Shared requirements

These are content and conversion specifications, not approved UI changes. They preserve the current design and require owner review before any visible copy or page structure is changed.

Every priority page should make the service definition, intended customer, real workflow, constraints, evidence, and contact path clear. Use only information Pivilis can verify. Google recommends descriptive titles/headings, crawlable links, and helpful people-first content; it does not require special AI-only markup. See [Google Search Essentials](https://developers.google.com/search/docs/essentials) and [Google's AI features guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

## AI Automation — `/services/ai-automation`

| Section | Requirement | Evidence/approval needed |
| --- | --- | --- |
| First answer | Explain the business problems Pivilis helps automate in plain language | Owner-approved service scope |
| Suitable customers | Describe observed workflow signals, not invented industries | Customer/problem evidence |
| Workflows | Cover only actual capabilities: e.g., follow-up, support, appointments, CRM, or workflow automation when offered | Integration and implementation evidence |
| Process | Discovery, workflow mapping, build/configuration, testing, handover/monitoring | Actual delivery process |
| Constraints | Clarify human review, data/access prerequisites, integration limits, and ongoing responsibilities | Technical owner review |
| Proof | One approved case study, demonstration, or clearly labelled concept | Rights and factual approval |
| CTA | Ask for the workflow/problem, current tools, desired outcome, and constraints | Sales owner review |

## Website Development — `/services/website-development`

| Section | Requirement | Evidence/approval needed |
| --- | --- | --- |
| First answer | State what Pivilis builds and what business purpose the website serves | Owner-approved positioning |
| Scope choices | Explain business, corporate, ecommerce, landing page, redesign, and maintenance only where actually offered | Current service scope |
| Process | Planning, content/input collection, design, build, review, launch, and handover | Actual delivery process |
| Technical clarity | Explain accessibility, performance, integrations, hosting, maintenance, or SEO work only where provided | Technical owner review |
| Suitability | Describe when a landing page, full website, or redesign may suit a buyer | Practical decision criteria |
| Proof | Approved portfolio work with project context, not client fabrication | Client permission |
| CTA | Request business goal, audiences, required features, timeframe, and existing website | Sales owner review |

## Video Editing & Advertising — `/services/video-editing-production`

| Section | Requirement | Evidence/approval needed |
| --- | --- | --- |
| First answer | Explain the video types and business communication problems the service addresses | Owner-approved scope |
| Inputs/deliverables | State source footage, scripting, revisions, formats, captions, ad versions, and handover only if supplied | Production owner review |
| Process | Brief, asset collection, edit/concept, review, revisions, delivery | Actual workflow |
| Distinctions | Clarify explainer, product, promotional, social, and advertising creative without implying guaranteed results | Service definitions |
| Rights/limits | Explain client asset rights, approvals, platform requirements, and scope boundaries | Legal/production review |
| Proof | Show only approved sample work and label concepts accurately | Usage rights |
| CTA | Request objective, platform, audience, assets, format, and deadline | Sales owner review |

## Measurement and schema

- Preserve existing canonical metadata and Service/Breadcrumb JSON-LD.
- Add structured data only for facts visible on the page and keep it aligned with approved content. Google's guidance explicitly says not to add structured data about non-visible information or create empty pages for markup. See [structured data guidance](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data).
- Track non-sensitive page-view, contact-view, form-start, and successful-submission events after analytics approval.

## 2026-10-23 implementation status

| Priority service | Before/current state | Change implemented | Owner approval still required |
| --- | --- | --- | --- |
| AI Automation | Existing category and capability structure remains intact | None; UI content was explicitly preserved | Workflow evidence, actual integrations, review/security constraints, approved demonstration or case-study material |
| Website Development | Existing category and capability structure remains intact | None; UI content was explicitly preserved | Actual delivery process, technical scope, maintenance commitments, portfolio permissions |
| Video Editing & Production | Existing category and capability structure remains intact | None; UI content was explicitly preserved | Approved work samples, asset/revision/rights process, delivery boundaries |

No metadata, visible copy, CTA, page hierarchy, or internal-link change was made in this session. The specifications remain proposed content work, not published claims.
