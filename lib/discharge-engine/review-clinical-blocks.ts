import type { NormalizedBlock } from "./normalize-engine";

export function reviewClinicalBlocks(blocks: NormalizedBlock[], warnings: string[]) {
  const byKey = new Map(blocks.map(b => [b.key, b]));
  const text = (key: string) => byKey.get(key)?.content || "";
  const codes = (key: string) => (byKey.get(key)?.icd10 || "").toUpperCase().match(/\b[A-Z]\d{2}(?:\.\d+)?\b/g) || [];
  const dx = ["principal_dx", "comorbidity", "complication", "other_diag", "final_diag"].map(text).join(" ");
  const warn = (message: string) => { if (!warnings.includes(message)) warnings.push(message); };
  // NHSO joint audit manual 2569, pp.31–32 §§2.1–2.4.1, p.33 §6.3, p.35 §12.1.
  // Review flags only; never modify diagnosis, grouping, or code.
  const hasCodeOnly = (v: string) => /[A-Z]\d{2}(?:\.\d+)?/i.test(v) &&
    !v.replace(/\b[A-Z]\d{2}(?:\.\d+)?\b/gi, "").replace(/[\s,;:/()+*-]/g, "");
  const diagnosisKeys = ["principal_dx", "comorbidity", "complication", "other_diag", "final_diag", "external_cause"];
  if (diagnosisKeys.some(k => hasCodeOnly(text(k)) || (!text(k).trim() && codes(k).length > 0))) {
    warn("NHSO audit 2569 p.32 §2.4.1: review diagnosis description alongside ICD code; code alone is insufficient.");
  }
  if (hasCodeOnly(text("icd9")) || /^\s*\d{2}\.\d{1,2}(?:[\s,;]+\d{2}\.\d{1,2})*\s*$/.test(text("icd9"))) {
    warn("NHSO audit 2569 p.32 §2.4.1: review procedure description alongside ICD-9 code; code alone is insufficient.");
  }
  if (/\b(?:history of|past illness|previous(?:ly)? resolved)\b|ประวัติเคยเป็น|โรคในอดีต/i.test(text("comorbidity"))) {
    warn("NHSO audit 2569 p.35 §12.1: verify whether historical disease was an active issue requiring care in this admission; do not automatically recode.");
  }
  if (/^(?:\s*ยาเดิม\s*|\s*(?:continue|resume)?\s*(?:home|previous|usual)\s+med(?:s|ications)?\s*)[.!]?$/i.test(text("treatment"))) {
    warn("NHSO audit 2569 p.33 §6.3: unspecified usual medication alone is insufficient evidence for comorbidity; verify specific physician orders and authentication.");
  }
  if (/\b(?:acute gastroenteritis|AGE)\b/i.test(dx)) warn("Review diagnosis wording and etiology; AGE/acute gastroenteritis was not automatically recoded.");
  if (codes("complication").some(c => [...codes("principal_dx"), ...codes("comorbidity")].includes(c))) warn("Review diagnosis grouping: overlapping complication code; confirm onset and each condition without deleting other diagnoses.");
  if (/\b(?:history of|pre[- ]?existing|chronic|underlying)\b/i.test(text("complication"))) warn("Review whether complication was newly developed during the admission; preserve diagnosis until clarified.");
  if (text("other_diag") && text("treatment")) warn("Review Other Diagnosis versus Comorbidity according to its documented effect on care, not treatment keywords alone.");
  if (/\b(?:sepsis|septic shock|acute kidney injury|respiratory failure)\b/i.test(text("principal_dx"))) warn("Review principal diagnosis against final physician documentation and applicable local coding rules; no automatic source or etiology substitution.");
  if (/\b(?:prc|packed red (?:blood )?cells?|transfusion|ffp)\b/i.test(text("treatment")) && !/\bana?emia\b/i.test(dx)) warn("Review transfusion indication and documented diagnoses; transfusion alone does not establish acute blood-loss anemia (D62).");
}

export function mergeReviewedRecalcBlock(base: NormalizedBlock, proposed: {content: string; icd10: string} | undefined, warnings: string[]): NormalizedBlock {
  if (!proposed) return {...base};
  const comparable = (s: string) => s.trim().replace(/\s+/g, " ").toLowerCase();
  if (comparable(proposed.content) !== comparable(base.content)) {
    const message = "Review recalculation: original text and existing code preserved because the model proposed different content; verify that the existing ICD code actually matches the original text before copying.";
    if (!warnings.includes(message)) warnings.push(message);
    return {...base};
  }
  return {...base, icd10: base.content.trim() ? proposed.icd10.trim() || base.icd10 : ""};
}
