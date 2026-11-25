import { estimateActualApiCostThbByModel } from "./api-cost";
import { estimateTokenBillingThbByModel } from "./token-billing";

export type SummaryBudgetBasis = "actual_api" | "legacy_internal";

const DEFAULT_MODEL_MAX_OUTPUT: Record<string, number> = {
  "gpt-5.6-sol": 128_000,
  "gpt-5.6": 128_000,
  "gpt-5.4": 128_000,
  "gpt-5.4-mini": 128_000,
  "gpt-5-mini": 128_000,
};

function alias(model: string): string {
  const value = String(model || "").trim().toLowerCase();
  return value.replace(/-(\d{4}-\d{2}-\d{2})$/, "");
}

export function getSummaryModelMaxOutputTokens(model: string): number | null {
  const key = alias(model);
  const configured = Number(process.env[`SUMMARY_${key.toUpperCase().replace(/[^A-Z0-9]/g, "_")}_MAX_OUTPUT_TOKENS`]);
  const hardMax = DEFAULT_MODEL_MAX_OUTPUT[key];
  if (hardMax === undefined) return null;
  if (Number.isSafeInteger(configured) && configured > 0) return Math.min(configured, hardMax);
  return hardMax;
}

/**
 * Return the largest provider request cap whose worst-case token estimate fits
 * the remaining allowance. Input cost is included and no output is silently
 * truncated; callers can reject when even one output token is unaffordable.
 */
export function boundSummaryOutputTokens(input: {
  model: string;
  inputTokens: number;
  remainingThb: number;
  basis: SummaryBudgetBasis;
  modelMaxOutputTokens: number;
}): number | null {
  if (!Number.isSafeInteger(input.inputTokens) || input.inputTokens < 0 ||
      !Number.isFinite(input.remainingThb) || input.remainingThb < 0 ||
      !Number.isSafeInteger(input.modelMaxOutputTokens) || input.modelMaxOutputTokens < 1) return null;
  const fits = (outputTokens: number) => {
    if (input.basis === "actual_api") {
      const estimate = estimateActualApiCostThbByModel({ inputTokens: input.inputTokens, outputTokens, totalTokens: input.inputTokens + outputTokens }, input.model);
      return estimate.status === "known" && estimate.estimatedCostThb <= input.remainingThb;
    }
    return estimateTokenBillingThbByModel({ inputTokens: input.inputTokens, outputTokens, totalTokens: input.inputTokens + outputTokens }, input.model).estimatedCostThb <= input.remainingThb;
  };
  if (!fits(0)) return null;
  let low = 0;
  let high = input.modelMaxOutputTokens;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (fits(mid)) low = mid;
    else high = mid - 1;
  }
  return low > 0 ? low : null;
}
