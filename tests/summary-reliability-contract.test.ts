import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { boundSummaryOutputTokens } from "../lib/summary-output-budget";

const route = readFileSync("app/api/summarize/route.ts", "utf8");
const page = readFileSync("app/app/page.tsx", "utf8");

describe("summary reliability source contracts", () => {
  it("preserves complete deidentified clinical input and lets the provider report context limits", () => {
    expect(route).toContain("const clinical = deidentify(preprocess.cleaned);");
    expect(route).toContain('"\\nCLINICAL TEXT:\\n" + clinical');
    expect(route).not.toContain("MAX_SUMMARY_CLINICAL_CHARS");
    expect(route).not.toContain('errorCode: "SUMMARY_INPUT_TOO_LONG"');
    expect(route).toContain("PROVIDER_CONTEXT_LIMIT");
  });

  it("preflights each provider call against the monetary allowance", () => {
    expect(route).toContain("boundSummaryOutputTokens");
    expect(route).toContain("remainingThb");
    expect(route).toContain("beforeCall");
    const cap = boundSummaryOutputTokens({
      model: "gpt-5.4",
      inputTokens: 2_000,
      remainingThb: 10,
      basis: "actual_api",
      modelMaxOutputTokens: 128_000,
    });
    expect(cap).toBeGreaterThan(0);
    expect(cap).toBeLessThan(128_000);
  });

  it("exposes truthful request progress stages in the UI", () => {
    for (const stage of ["preparing", "processing", "validating", "applying_results"]) {
      expect(page).toContain(`"${stage}"`);
    }
    expect(page).not.toContain('"sending"');
    expect(page).not.toContain('"saving"');
    expect(page).toContain("โดยไม่แสดงเปอร์เซ็นต์สมมติ");
  });

  it("keeps actionable model failure codes visible to the client", () => {
    for (const code of ["MODEL_EMPTY_OUTPUT", "MODEL_INVALID_JSON", "MODEL_REPAIR_INVALID_JSON", "MODEL_OUTPUT_INCOMPLETE", "PROVIDER_CONTEXT_LIMIT", "PROVIDER_TIMEOUT"]) {
      expect(route).toContain(code);
    }
    expect(route).toContain("retry_max_output_tokens");
  });

  it("charges the same raw-input credit tier before and after OCR", () => {
    expect(route).toContain("const estimatedInputChars = String(body.inputs?.order_sheet || \"\").length + String(body.inputs?.other || \"\").length;");
    expect(route).toContain("const requiredCreditsForCase = mode === \"generate\" ? estimatedCreditsForCase : 0;");
    expect(route).not.toContain("getBoostPassesRequired({ totalInputChars: mergedRaw.length");
  });
});
