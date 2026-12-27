import { describe, expect, it } from "vitest";
import { mergeReviewedRecalcBlock, reviewClinicalBlocks } from "../lib/discharge-engine/review-clinical-blocks";
import { alignPrincipalEngineToPrincipalBlock, synthesizeEngineFromBlocks, type NormalizedBlock } from "../lib/discharge-engine/normalize-engine";

const b = (key: string, content: string, icd10 = ""): NormalizedBlock => ({ key, title: key, order: 0, content, icd10 });

describe("clinical summary review guards", () => {
  it("does not convert transfusion into blood-loss anemia", () => {
    const blocks = [b("principal_dx", "Thrombocytopenia", "D69.6"), b("treatment", "FFP, platelet transfusion"), b("comorbidity", "")];
    const initial = structuredClone(blocks);
    const warnings: string[] = [];
    reviewClinicalBlocks(blocks, warnings);
    expect(blocks).toEqual(initial);
    expect(warnings.some(w => w.includes("D62"))).toBe(true);
  });
  it("does not interpret platelet testing as a transfusion", () => {
    const warnings: string[] = [];
    reviewClinicalBlocks([b("treatment", "Repeat platelet count")], warnings);
    expect(warnings).toHaveLength(0);
  });
  it("preserves multiple complications even with one overlapping code", () => {
    const blocks = [b("principal_dx", "Sepsis", "A41.9"), b("complication", "Sepsis, AKI", "A41.9, N17.9"), b("comorbidity", "Pneumonia", "J18.9")];
    const initial = structuredClone(blocks);
    const warnings: string[] = [];
    reviewClinicalBlocks(blocks, warnings);
    expect(blocks).toEqual(initial);
    expect(warnings.join(" ")).toContain("overlapping complication");
    expect(warnings.join(" ")).toContain("no automatic source");
  });
  it("preserves diagnosis/code pairs if model changes recalc diagnosis", () => {
    const prior = b("principal_dx", "Acute kidney injury", "N17.9");
    const warnings: string[] = [];
    expect(mergeReviewedRecalcBlock(prior, { content: "Pneumonia", icd10: "J18.9" }, warnings)).toEqual(prior);
    expect(warnings).toHaveLength(1);
  });
  it("accepts recalc code when text agrees, preserves original text exactly", () => {
    const prior = b("principal_dx", "Acute kidney injury", "");
    expect(mergeReviewedRecalcBlock(prior, { content: "acute  kidney injury", icd10: "N17.9" }, [])).toEqual({ ...prior, icd10: "N17.9" });
  });
  it("does not resurrect erased diagnosis or mark unsupported synthesized fields as chart-supported", () => {
    const engine = synthesizeEngineFromBlocks([b("principal_dx", "Pneumonia", "J18.9")]);
    expect(engine.principal_diagnosis.trust_label).toBe("missing_documentation");
    const aligned = alignPrincipalEngineToPrincipalBlock(engine, [b("principal_dx", "")]);
    expect(aligned.principal_diagnosis.text).toBe("");
    expect(aligned.principal_diagnosis.icd10).toBeUndefined();
    expect(aligned.principal_diagnosis.evidence).toEqual([]);
  });
});
