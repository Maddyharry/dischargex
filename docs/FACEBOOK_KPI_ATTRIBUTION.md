# Facebook knowledge pilot: consented attribution

Status: local implementation for review; not production-verified.

Use exactly the approved query tuple on public landing pages:
- utm_source=facebook
- utm_medium=social
- utm_campaign=knowledge_pilot
- utm_content: pneumonia_01, dyspnea_02, discharge_checklist_03, lab_review_04,
  principal_dx_05, aspiration_06, respiratory_failure_07, demo_reel_08
- Optional utm_id=dx_knowledge_pilot and utm_source_platform=facebook.

Analytics must be explicitly consented. The GA4 public page_view and GA
config use the reconstructed approved query only. Unknown/duplicate UTM keys
or values invalidate the whole campaign; all other query parameters and hash
are omitted and referrer remains blank. Ads config and conversion payloads are
unchanged. Private routes remain suppressed.

For subsequent manual GA4 events, first-touch campaign metadata survives
navigation in the same consenting tab for up to 30 minutes from arrival,
not across devices/tabs or indefinitely. Queue attribution is captured at
event creation, not at flush, so an old event is never retrospectively
assigned to a new campaign. Session storage is best effort; no campaign data
is persisted in localStorage, internal telemetry payloads, or database.
Consent changes clear the session attribution state and old versions fail
validation. GA custom event parameters contain only approved constants.

## Verification after deployment

1. Use a consented synthetic visit to the approved public link, check GA
   DebugView/Realtime for the canonical page_location and campaign acquisition.
   Verify rejected consent and sensitive routes do not send Google events.
2. Register four event-scoped GA4 custom definitions:
   dx_campaign_source, dx_campaign_medium, dx_campaign_name, dx_campaign_content.
   Verify a synthetic email signup and first-case completion followed by a
   return to a public page with no patient data in outgoing event fields.
3. Inspect Meta post reach, reactions/comments/shares/saves and outbound
   link clicks at 48h and 7d. Compare GA4 session source/medium, campaign,
   landing and consented conversion events when reports are available.
4. Keep site-wide signup/account creation, first-case and payment totals
   separately as operational counts, not Facebook-attributed conversions.
   Admin digest trialActiveUsers is not the exact first-case metric.
   Payment request status is not necessarily completed cash receipt.

Limitations: no retroactive attribution, no new user IDs, no OAuth signup
instrumentation, no claims that GA4 accepted an event until live verification.
Signup reflects successful account creation, not necessarily verified email.
Private route GA events still queue until the browser returns to a public
route; expired or lost session attribution is not recovered. Purchase event
still requires existing verified Stripe return flow. GA reporting may lag.
