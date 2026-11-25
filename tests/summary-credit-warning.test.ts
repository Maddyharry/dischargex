import { describe, expect, it } from "vitest";
import {
  buildSummaryCreditConfirmation,
  getSummaryCreditRequirement,
} from "../lib/summary-credit-warning";

describe("summary credit warning", () => {
  it("matches the server's long-case and image policy", () => {
    // Context labels add characters server-side, but must not move this raw
    // 11,990-character case into the 2-credit tier.
    expect(getSummaryCreditRequirement({ orderSheetLength: 11_990, otherLength: 0 })).toBe(1);
    expect(getSummaryCreditRequirement({ orderSheetLength: 11_999, otherLength: 0 })).toBe(1);
    expect(getSummaryCreditRequirement({ orderSheetLength: 12_000, otherLength: 0 })).toBe(2);
    expect(getSummaryCreditRequirement({ orderSheetLength: 1, otherLength: 1, imageCount: 1 })).toBe(2);
  });

  it("distinguishes policy-tier messaging from explicitly selected Boost", () => {
    expect(buildSummaryCreditConfirmation({ requiredCredits: 1, useBoost: false })).toBeNull();
    const packageWarning = buildSummaryCreditConfirmation({ requiredCredits: 2, useBoost: false });
    expect(packageWarning).toContain("เคสนี้ยาว/มีรูป จัดอยู่ในระดับ 2 เครดิต");
    expect(packageWarning).toContain("โควตารายวัน วงเงิน AI หรือเงื่อนไขแพ็กเกจ");
    expect(packageWarning).not.toContain("จะหัก");
    expect(buildSummaryCreditConfirmation({ requiredCredits: 2, useBoost: true })).toContain("Boost 2 สิทธิ์");
    expect(buildSummaryCreditConfirmation({ requiredCredits: 2, useBoost: true })).toContain("หากการสร้างล้มเหลวจะไม่ตัดเครดิต/Boost");
  });
});
