import { describe, expect, it } from "vitest";
import { NHSO_AUDIT_2569_REVIEW_INSTRUCTIONS } from "../lib/discharge-engine/nhso-audit-2569";
import { reviewClinicalBlocks } from "../lib/discharge-engine/review-clinical-blocks";
import type { NormalizedBlock } from "../lib/discharge-engine/normalize-engine";
const b = (key:string,content:string,icd10=""):NormalizedBlock=>({key,content,icd10,title:key,order:0});
function review(blocks:NormalizedBlock[]) {
  const before=structuredClone(blocks); const warnings:string[]=[];
  reviewClinicalBlocks(blocks,warnings); expect(blocks).toEqual(before); return warnings.join("\n");
}
describe("Thai joint audit 2569 draft review-only safeguards",()=>{
  it("flags code-only diagnosis and preserves it",()=>expect(review([b("principal_dx","J18.9","J18.9")])).toContain("§2.4.1"));
  it("flags ICD code without diagnosis text",()=>expect(review([b("principal_dx","","J18.9")])).toContain("§2.4.1"));
  it("does not flag full diagnosis with code",()=>expect(review([b("principal_dx","Pneumonia","J18.9")])).not.toContain("§2.4.1"));
  it("flags ICD9 code only",()=>expect(review([b("icd9","96.04, 96.71")])).toContain("§2.4.1"));
  it("flags explicitly historical comorbidity without recoding",()=>expect(review([b("comorbidity","History of diabetes","E11.9")])).toContain("§12.1"));
  it("does not flag ordinary chronic condition absent explicit history",()=>expect(review([b("comorbidity","Diabetes mellitus","E11.9")])).not.toContain("§12.1"));
  it("warns unspecified home medications",()=>expect(review([b("comorbidity","Hypertension","I10"),b("treatment","ยาเดิม")])).toContain("§6.3"));
  it("does not infer insufficient reconciliation from specific orders",()=>expect(review([b("treatment","Continue amlodipine 5 mg orally daily")])).not.toContain("§6.3"));
  it("prompt includes physician review, source scope and negative controls",()=>{const txt=NHSO_AUDIT_2569_REVIEW_INSTRUCTIONS.join(" "); expect(txt).toContain("applicable edition");expect(txt).toContain("consult request AND response");expect(txt).toContain("Never claim");expect(txt).toContain("isolated tests");});
});
