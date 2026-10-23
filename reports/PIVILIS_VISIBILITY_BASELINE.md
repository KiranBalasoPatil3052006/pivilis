# Pivilis Visibility Baseline

## Status at baseline

| Metric | Status | Evidence | Next collection method |
| --- | --- | --- | --- |
| Google indexed pages | Unknown | Search Console unavailable | Verify property and export Page Indexing report |
| Google impressions/clicks/CTR | Unknown | Search Console unavailable | Export performance data by query/page/device/country |
| Bing index and traffic | Unknown | Bing Webmaster Tools unavailable | Verify site and review crawl/performance reports |
| AI citations | Unknown | No platform test log or Bing AI Performance access | Use the monthly test log and Bing AI Performance if available |
| Organic conversions | Unknown | No analytics/event tracking in source | Implement approved privacy-conscious measurement |
| Sitemap inventory | 87 URLs observed | Live sitemap check on 2026-10-22 | Recheck after releases |
| Key public route status | Sampled `200` | Baseline audit | Run controlled route monitor after releases |
| `www` availability | Failed DNS resolution | Live check on 2026-10-22 | Test after DNS/hosting owner change |

## Measurement specification

### Search Console

Segment reports by the homepage, AI Automation, Website Development, Video Editing & Production, other service categories, and capability pages. Export query, page, country, device, impressions, clicks, CTR, and average-position fields monthly. Treat average position as a diagnostic, not a business outcome.

### Bing Webmaster Tools

Verify the site, submit the canonical sitemap, inspect crawl/index status, and use AI Performance if it is available to the verified account. Bing documents that AI Performance can show citations, cited pages, and grounding-query samples; these are citation observations, not rankings. See [Microsoft's announcement](https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/).

### Analytics and qualified leads

Before adding any tag, select a privacy/compliance approach and verify whether consent is required for the target markets. Track only:

1. `service_page_view` with a service identifier.
2. `contact_page_view`.
3. `enquiry_form_start`.
4. `enquiry_form_submit_success`.
5. A CRM-side field for priority service, market, source, and lead qualification.

Do not send enquiry text, names, email addresses, or other form contents to analytics events.

## Monthly AI visibility log

| Date | Platform | Region/account | Exact prompt | Pivilis mentioned | Cited URL | Accuracy | Other brands | Follow-up |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| YYYY-MM-DD | ChatGPT Search / Copilot / Perplexity / Gemini / Google AI | Record context | Record verbatim | Yes/No | URL/none | Accurate/partial/inaccurate | Names/none | Content or measurement action |

Prompts must focus on actual offerings, for example AI workflow automation for businesses, website development, and video advertising. One prompt result is not evidence of sustained visibility.

## Baseline acceptance criteria

- Search Console and Bing Webmaster Tools are verified by the owner.
- Canonical sitemap is submitted to both where supported.
- One approved analytics implementation records non-sensitive funnel events.
- A first 28-day report exists before conversion/ranking claims are made.
- The `www` host is externally verified or explicitly tracked as unresolved.

## 2026-10-23 status update

The current repository still contains no authorized analytics or webmaster-tool integration. No measured visibility field was replaced with an estimate. The planned live recheck was not performed because the execution connector quota was unavailable; retain the 2026-10-22 HTTP observations as historical baseline only until a new live check is recorded.
