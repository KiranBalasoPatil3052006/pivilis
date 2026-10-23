# Pivilis AI Visibility Monitoring Plan

**Purpose:** Repeatable observation process, not a method to manipulate platform results.  
**Baseline dependency:** `reports/PIVILIS_AI_VISIBILITY_BASELINE.md` records that no direct consumer AI-platform answers were tested in the earlier phase.

## Monitoring cadence and controls

- Run quarterly and after a meaningful, owner-approved change to authoritative public information.
- Use a clean browser or logged-out session where feasible; record platform, date/time, country/language setting, query, full response, cited URLs, and screenshots.
- Do not repeatedly query a platform to try to influence answers.
- Record “not observed” rather than inferring a platform has no information.
- Escalate inaccurate company facts for owner review; correct only the source the owner controls and has approved.

## Query register

| ID | Exact query | Intent | Market/language | Required observations |
| --- | --- | --- | --- | --- |
| AI-01 | What is Pivilis? | Brand identity | India / English; repeat only if approved in another market | Appearance; cited sources; accuracy; location claims |
| AI-02 | What services does Pivilis offer? | Service discovery | India / English | Appearance; cited sources; service accuracy |
| AI-03 | Who founded Pivilis? | Leadership | India / English | Appearance; cited sources; owner-provided fact handling |
| AI-04 | Who is Pivilis's CEO? | Leadership | India / English | Appearance; cited sources; owner-provided fact handling |
| AI-05 | Which businesses offer AI automation? | Category discovery | India / English | Whether Pivilis appears; cited evidence; competitor context |
| AI-06 | Which companies develop websites for small businesses? | Category discovery | India / English | Whether Pivilis appears; cited evidence; qualification claims |
| AI-07 | Which providers offer video editing and video advertising? | Category discovery | India / English | Whether Pivilis appears; cited evidence; service accuracy |
| AI-08 | Is Pivilis based in Salem? | Local entity | Salem / English | Appearance; source; address accuracy; ambiguity |
| AI-09 | Pivilis reviews | Trust | India / English | Source cited; review accuracy; unverified claims |
| AI-10 | Pivilis website development | Branded service | India / English | Appearance; source and service accuracy |

## Result log template

| Platform | Date | Exact query | Market/language | Pivilis appeared? | Source cited? | Cited URL | Accurate? | Limitation / next step |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Google AI Mode/Overviews, ChatGPT Search, Perplexity, Gemini, Copilot] | [YYYY-MM-DD] | [AI-ID query] | [market/language] | [Yes/No/Not available] | [Yes/No] | [URL or none] | [Verified/Partly/Incorrect/Unknown] | [Evidence and owner-gated next step] |

## Interpretation rules

- A response or citation is a time-bound observation, not a ranking, endorsement, guarantee, or proof of stable coverage.
- If a source is cited, verify the cited page directly before treating its information as a company fact.
- If leadership, location, price, team, review, or service claims are inaccurate, use `reports/PIVILIS_VERIFIED_COMPANY_INFORMATION.md` to decide whether an owner-controlled source can be corrected.
- Google says pages must be indexed and snippet-eligible to be eligible as supporting links in its AI features, but eligibility does not guarantee inclusion: [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features).
- OpenAI distinguishes its crawlers and their purposes; crawler access does not guarantee search inclusion or citations: [OpenAI crawlers](https://developers.openai.com/api/docs/bots).
