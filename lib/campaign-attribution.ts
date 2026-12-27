import type { AnalyticsConsent } from "./analytics-consent";

const CONTENT = new Set([
  "pneumonia_01", "dyspnea_02", "discharge_checklist_03", "lab_review_04",
  "principal_dx_05", "aspiration_06", "respiratory_failure_07", "demo_reel_08",
]);
const KEYS = new Set(["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_id", "utm_source_platform"]);
const SESSION_KEY = "dx_campaign_session_v1";
const EVENT_KEY = "dx_campaign_events_v1";
const TTL_MS = 30 * 60 * 1000;
type Campaign = { content: string; id: boolean; platform: boolean };
type FirstTouch = { campaign: Campaign; capturedAt: number; consentSavedAt: string };

export function parseApprovedCampaign(search: string): Campaign | null {
  if (search.length > 2048) return null;
  const params = new URLSearchParams(search);
  const seen = new Set<string>();
  for (const key of params.keys()) {
    if (!key.toLowerCase().startsWith("utm_")) continue;
    if (!KEYS.has(key) || seen.has(key)) return null;
    seen.add(key);
  }
  const content = params.get("utm_content") ?? "";
  if (params.get("utm_source") !== "facebook" || params.get("utm_medium") !== "social" ||
      params.get("utm_campaign") !== "knowledge_pilot" || !CONTENT.has(content)) return null;
  if (params.has("utm_id") && params.get("utm_id") !== "dx_knowledge_pilot") return null;
  if (params.has("utm_source_platform") && params.get("utm_source_platform") !== "facebook") return null;
  return { content, id: params.has("utm_id"), platform: params.has("utm_source_platform") };
}

export function approvedCampaignSearch(campaign: Campaign | null): string {
  if (!campaign || !CONTENT.has(campaign.content)) return "";
  const params = new URLSearchParams({
    utm_source: "facebook", utm_medium: "social", utm_campaign: "knowledge_pilot",
    utm_content: campaign.content,
  });
  if (campaign.id) params.set("utm_id", "dx_knowledge_pilot");
  if (campaign.platform) params.set("utm_source_platform", "facebook");
  return "?" + params.toString();
}

export function campaignEventParameters(campaign: Campaign | null) {
  return campaign && CONTENT.has(campaign.content) ? {
    dx_campaign_source: "facebook",
    dx_campaign_medium: "social",
    dx_campaign_name: "knowledge_pilot",
    dx_campaign_content: campaign.content,
  } : {};
}

function validateTouch(value: unknown, consent: AnalyticsConsent | null, now: number): FirstTouch | null {
  if (!consent?.analytics || !value || typeof value !== "object") return null;
  const t = value as Partial<FirstTouch>;
  const c = t.campaign;
  if (!c || !CONTENT.has(c.content) || typeof c.id !== "boolean" || typeof c.platform !== "boolean" ||
      t.consentSavedAt !== consent.savedAt || typeof t.capturedAt !== "number" ||
      !Number.isFinite(t.capturedAt) || t.capturedAt > now || now - t.capturedAt >= TTL_MS) return null;
  return { campaign: { content: c.content, id: c.id, platform: c.platform },
    consentSavedAt: consent.savedAt, capturedAt: t.capturedAt };
}

export function getFirstTouchCampaign(consent: AnalyticsConsent | null, now = Date.now()): FirstTouch | null {
  try {
    const touch = validateTouch(JSON.parse(window.sessionStorage.getItem(SESSION_KEY) || "null"), consent, now);
    if (!touch) window.sessionStorage.removeItem(SESSION_KEY);
    return touch;
  } catch { return null; }
}

export function captureApprovedCampaign(search: string, consent: AnalyticsConsent | null, now = Date.now()) {
  if (!consent?.analytics || getFirstTouchCampaign(consent, now)) return;
  const campaign = parseApprovedCampaign(search);
  if (!campaign) return;
  try {
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify({ campaign, capturedAt: now, consentSavedAt: consent.savedAt }));
  } catch { /* No attribution if session storage is unavailable. */ }
}

// A snapshot keyed by the existing opaque event dedupe key prevents attributing a
// queued event to a campaign the visitor arrived from later. Nothing new in localStorage.
function readEventTouches(consent: AnalyticsConsent | null, now: number): [string, FirstTouch][] {
  try {
    const raw = JSON.parse(window.sessionStorage.getItem(EVENT_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw.slice(-100).flatMap((entry: unknown) => {
      if (!Array.isArray(entry) || typeof entry[0] !== "string") return [];
      const touch = validateTouch(entry[1], consent, now);
      return touch ? [[entry[0], touch] as [string, FirstTouch]] : [];
    });
  } catch { return []; }
}

export function rememberQueuedCampaign(key: string, consent: AnalyticsConsent | null, now = Date.now()) {
  const touch = getFirstTouchCampaign(consent, now);
  if (!touch) return;
  try {
    const entries = readEventTouches(consent, now).filter(([eventKey]) => eventKey !== key);
    window.sessionStorage.setItem(EVENT_KEY, JSON.stringify([...entries, [key, touch]].slice(-100)));
  } catch { /* Best effort. */ }
}

export function getQueuedCampaign(key: string, consent: AnalyticsConsent | null, now = Date.now()): Campaign | null {
  return readEventTouches(consent, now).find(([eventKey]) => eventKey === key)?.[1].campaign ?? null;
}

export function clearCampaignSession() {
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
    window.sessionStorage.removeItem(EVENT_KEY);
  } catch { /* Consent version and expiry also prevent stale use. */ }
}
