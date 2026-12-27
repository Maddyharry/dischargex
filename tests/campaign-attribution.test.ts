import { afterEach, describe, expect, it, vi } from "vitest";
import { approvedCampaignSearch, captureApprovedCampaign, clearCampaignSession, getFirstTouchCampaign, getQueuedCampaign, parseApprovedCampaign, rememberQueuedCampaign } from "@/lib/campaign-attribution";
import { buildSafePublicPageViewParameters } from "@/app/components/GoogleTag";
import { buildSafeGoogleEventParameters } from "@/lib/safe-analytics-client";

const query = "?utm_source=facebook&utm_medium=social&utm_campaign=knowledge_pilot&utm_content=pneumonia_01";
const consent = { analytics: true, marketing: false, savedAt: "2026-12-27T01:00:00Z" };
const now = 1000000;

function stubSession() {
  const values = new Map<string, string>();
  vi.stubGlobal("window", { sessionStorage: {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
  } });
  return values;
}

afterEach(() => vi.unstubAllGlobals());

describe("campaign allowlist", () => {
  it("keeps only exact approved marketing metadata, never other query values", () => {
    expect(approvedCampaignSearch(parseApprovedCampaign(query + "&fbclid=private&Hn=12345&email=a@example.test"))).toBe(query);
    expect(approvedCampaignSearch(parseApprovedCampaign(query + "&utm_id=dx_knowledge_pilot&utm_source_platform=facebook"))).toBe(query + "&utm_id=dx_knowledge_pilot&utm_source_platform=facebook");
  });
  it.each([
    query.replace("pneumonia_01", "patient-123"),
    query.replace("facebook", "unknown"),
    query + "&utm_content=dyspnea_02",
    query + "&utm_term=patient",
    query + "&utm_id=123456",
    query + "&UTM_SOURCE=facebook",
    query + "&extra=" + "x".repeat(2200),
  ])("rejects unknown or ambiguous campaign: %#", (input) => {
    expect(parseApprovedCampaign(input)).toBeNull();
  });
  it("captures the approved link on public routes, never on private routes", () => {
    expect(buildSafePublicPageViewParameters("/knowledge/pneumonia", "https://dischargex.net", "G-TEST", query + "&secret=x")).toEqual({
      send_to: "G-TEST", page_location: "https://dischargex.net/knowledge/pneumonia" + query, page_referrer: "",
    });
    expect(buildSafePublicPageViewParameters("/app/profile", "https://dischargex.net", "G-TEST", query)).toBeNull();
  });
  it("sends only known fixed custom dimensions on manual GA events", () => {
    const fields = buildSafeGoogleEventParameters({ event: "sign_up" }, "opaque", "/pricing?secret=x", "https://dischargex.net", parseApprovedCampaign(query));
    expect(fields).toMatchObject({
      dx_campaign_source: "facebook", dx_campaign_medium: "social", dx_campaign_name: "knowledge_pilot",
      dx_campaign_content: "pneumonia_01", page_location: "https://dischargex.net/pricing", page_referrer: "",
    });
  });
});

describe("consented session first touch", () => {
  it("does not store attribution without analytics consent", () => {
    const values = stubSession();
    captureApprovedCampaign(query, null, now);
    captureApprovedCampaign(query, { ...consent, analytics: false }, now);
    expect(values.size).toBe(0);
  });
  it("remains first touch within same tab and expires after 30 minutes", () => {
    stubSession();
    captureApprovedCampaign(query, consent, now);
    captureApprovedCampaign(query.replace("pneumonia_01", "dyspnea_02"), consent, now + 1000);
    expect(getFirstTouchCampaign(consent, now + 2000)?.campaign.content).toBe("pneumonia_01");
    expect(getFirstTouchCampaign(consent, now + 30 * 60 * 1000)).toBeNull();
  });
  it("never reattributes an event queued before the landing and respects consent changes", () => {
    stubSession();
    rememberQueuedCampaign("unattributed", consent, now);
    captureApprovedCampaign(query, consent, now + 100);
    rememberQueuedCampaign("attributed", consent, now + 200);
    expect(getQueuedCampaign("unattributed", consent, now + 300)).toBeNull();
    expect(getQueuedCampaign("attributed", consent, now + 300)?.content).toBe("pneumonia_01");
    expect(getQueuedCampaign("attributed", { ...consent, savedAt: "2026-12-27T02:00:00Z" }, now + 300)).toBeNull();
    expect(getQueuedCampaign("attributed", { ...consent, analytics: false }, now + 300)).toBeNull();
    clearCampaignSession();
    expect(getQueuedCampaign("attributed", consent, now + 300)).toBeNull();
  });
});
