import { describe, expect, it } from "vitest";
import { boundSummaryOutputTokens, getSummaryModelMaxOutputTokens } from "../lib/summary-output-budget";

describe("summary output budget", () => {
  it("bounds output from remaining actual API allowance instead of a fixed token cap", () => {
    const modelMax = getSummaryModelMaxOutputTokens("gpt-5.4")!;
    const bounded = boundSummaryOutputTokens({ model: "gpt-5.4", inputTokens: 2_000, remainingThb: 10, basis: "actual_api", modelMaxOutputTokens: modelMax });
    expect(bounded).toBeGreaterThan(0);
    expect(bounded).toBeLessThan(modelMax);
  });

  it("returns no affordable request when the allowance cannot cover the request minimum", () => {
    expect(boundSummaryOutputTokens({ model: "gpt-5-mini", inputTokens: 100_000, remainingThb: 0, basis: "legacy_internal", modelMaxOutputTokens: 100_000 })).toBeNull();
  });

  it("never lets an environment override exceed the documented provider maximum", () => {
    const previous = process.env.SUMMARY_GPT_5_4_MAX_OUTPUT_TOKENS;
    process.env.SUMMARY_GPT_5_4_MAX_OUTPUT_TOKENS = "999999";
    expect(getSummaryModelMaxOutputTokens("gpt-5.4")).toBe(128_000);
    if (previous === undefined) delete process.env.SUMMARY_GPT_5_4_MAX_OUTPUT_TOKENS;
    else process.env.SUMMARY_GPT_5_4_MAX_OUTPUT_TOKENS = previous;
  });

  it("supports a larger retry budget when the remaining allowance permits it", () => {
    const modelMax = getSummaryModelMaxOutputTokens("gpt-5.4")!;
    const initial = boundSummaryOutputTokens({ model: "gpt-5.4", inputTokens: 1_000, remainingThb: 20, basis: "actual_api", modelMaxOutputTokens: 4_000 });
    const retry = boundSummaryOutputTokens({ model: "gpt-5.4", inputTokens: 1_000, remainingThb: 20, basis: "actual_api", modelMaxOutputTokens: modelMax });
    expect(initial).toBe(4_000);
    expect(retry).toBeGreaterThan(initial!);
  });
});
