import type { NormalizedBlock } from "./normalize-engine";

export function reviewClinicalBlocks(blocks: NormalizedBlock[], warnings: string[]) {
  const byKey = new Map(blocks.map(b => [b.key, b]));
  const text = (key: string) => byKey.get(key)?.content || "";
  const codes = (key: string) => (byKey.get(key)?.icd10 || "").toUpperCase().match(/\b[A-Z]\d{2}(?:\.\d+)?\b/g) || [];
  const dx = ["principal_dx", "comorbidity", "complication", "other_diag", "final_diag"].map(text).join(" ");
  const warn = (message: string) => { if (!warnings.includes(message)) warnings.push(message); };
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
