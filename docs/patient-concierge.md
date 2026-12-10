# NorthStar Patient Concierge

The floating launcher is available on public information pages. It is omitted on contact, patient forms, and smile-preview pages. `/?concierge=1` opens the panel for review. The panel, answer catalogue, and AI controls load after interaction; no OpenAI request happens on page load or topic-button selection.

## Reviewed information

Update `shared/concierge.mjs` to edit approved answers and topic descriptions. Keep treatment claims aligned with the website. Office addresses and the consultation-request links use `src/data/offices.ts`. The $199 fee includes consultation and CBCT; treatment prices are separate. Brooklyn remains a future January 4, 2027 opening. Requests are never represented as confirmed bookings.

## AI matching

`POST /api/concierge` uses the existing server-only OpenAI credential resolver and the Responses API (`gpt-4.1-mini`, `store:false`). Only the latest general question is sent, after an explicit visitor opt-in. The model selects one validated topic ID; the browser displays the reviewed answer for that ID. Free-form model-generated medical claims and links never reach the page. Requests have size, origin, timeout and schema checks; Netlify rate limiting is configured at ten requests per IP/domain per minute. This is not an overall spending cap. Set an API-project spending budget in the provider dashboard.

Set `CONCIERGE_AI_ENABLED=false` in Netlify to disable AI requests while preserving all guided topics, office information, and consultation links. If no valid configured credential is available, the UI gives a clear fallback to topics and the practice phone. No API credential is included in the frontend.

## Privacy boundaries

This first version is for general practice information, not clinical intake, diagnosis, medical histories, symptoms, patient photos, or emergency response. It provides a privacy notice and opt-in, routes recognized private or urgent input to fixed messages without forwarding it to OpenAI, does not write chat messages to storage or intentionally log request/response bodies, and clears in-memory messages when the panel closes or the visitor clears it. Pattern filters cannot detect all sensitive text. Do not characterize this as a HIPAA-compliant patient communications platform or claim zero retention: `store:false` does not by itself establish contractual retention policies. Review hosting/provider BAAs, endpoint coverage, retention and the public privacy notice before expanding to clinical data or production patient intake.

The first version is English-only (`translate=no`) so the AI opt-in and reviewed clinical wording are not silently translated. Multilingual content can be added with reviewed translations. DNS booking integration remains pending provider details; existing request forms are used now.

## Validation

- `node --test scripts/check-concierge.mjs`
- `npx tsc -b && npx vite build`
- `npm run test:seo`
- Preview: guided questions, office selection/request URL, AI consent and one synthetic general question, unavailable fallback, keyboard close, narrow-screen layout, clear chat, private-page exclusion.
