# Pivilis AI Visibility Baseline

**Baseline date:** 2026-10-24  
**Scope:** Technical readiness plus a reproducible external test plan. No direct consumer AI-assistant result was claimed or recorded in this session.

## Technical readiness observed locally

| Check | Local observation | Limitation |
| --- | --- | --- |
| Public crawl access | Generated robots allows public paths and explicitly allows `OAI-SearchBot` | Local generation does not prove the production robots response |
| Training crawler policy | No separate `GPTBot` rule was found | Absence of a dedicated rule is not an owner preference decision; do not alter without approval |
| Rendered HTML | Representative pages are prerendered/static or statically generated and returned HTML with canonical links and JSON-LD | A local response does not prove external crawling/indexing |
| Entity schema | Organization and WebSite JSON-LD are present without unverified ratings, addresses, founders, or prices | Schema does not guarantee citations or rich results |
| Sitemap | 87 unique canonical apex URLs are emitted | Production availability still requires post-deployment verification |

## Actual AI-assisted search observations

| Platform | Date | Exact query | Market/language context | Did Pivilis appear? | Source cited | Limitation |
| --- | --- | --- | --- | --- | --- | --- |
| Google AI Overviews / AI Mode | Not directly tested | N/A | N/A | Not observed | N/A | Platform output is query-, market-, account-, and time-dependent; no direct test was available |
| ChatGPT Search | Not directly tested | N/A | N/A | Not observed | N/A | No controlled end-user search test was run |
| Microsoft Copilot / Bing | Not directly tested | N/A | N/A | Not observed | N/A | No controlled end-user search test was run |

## Reproducible test plan

Run from a logged-out or clean-profile environment and record screenshots, response text, cited URLs, date, country/language, and whether results are personalized.

1. `What is Pivilis?`
2. `Pivilis services`
3. `Pivilis AI automation`
4. `Pivilis website development`
5. `Pivilis video editing`
6. `Pivilis Salem`
7. `Who founded Pivilis?`
8. `Pivilis reviews`
9. `Pivilis alternatives`
10. `AI automation company Salem`
11. `website development company Salem`
12. `video editing agency Tamil Nadu`

Repeat in the intended India market and at least one international market only after the owner confirms which markets are actively served. Do not treat a single output as comprehensive coverage, and do not claim a citation or absence is stable.

## Interpretation and guidance

Google states that pages need to be indexed and eligible for normal Search snippets to be eligible as supporting links in AI features; meeting requirements does not guarantee inclusion: [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features). Google also treats AEO/GEO as normal SEO applied to generative experiences: [AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). OpenAI documents search and training crawler distinctions: [OpenAI crawlers](https://developers.openai.com/api/docs/bots).

## Next baseline checkpoints

- Verify the deployed `robots.txt` and sitemap after the next approved deployment.
- Capture actual Search Console and Bing Webmaster Tools data with account access.
- Record official external profiles only after ownership and company facts are confirmed.
- Use the same query set quarterly; compare citations and sources without interpreting them as rankings or guarantees.
