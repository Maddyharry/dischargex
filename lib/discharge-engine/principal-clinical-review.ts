/**
 * Source-scoped review only: Thai MoPH SCG 2017 pp.25–27 (PDF pp.31–33)
 * https://mid.nmd.go.th/wp-content/uploads/2022/02/Guideline-2017.pdf#page=33
 * NHSO joint three-fund Audit 2569 pp.31–37 (applicable edition and later amendments must be checked).
 * https://www.uckkpho.com/audit-guidelines-for-3-funds-year-2026/
 * Never derive diagnosis or a code from culture alone, or edit clinician grouping automatically.
 */
export type CultureStatus = "not_relevant"|"missing"|"pending"|"negative"|"positive"|"unclear"|"unavailable";
export type CultureAnswer = "pending"|"negative"|"positive"|"unavailable";
export const CULTURE_ANSWER_TEXT: Record<CultureAnswer,string> = {
 pending: "Clinician clarification: blood culture result pending.",
 negative: "Clinician clarification: blood culture no growth (negative).",
 positive: "Clinician clarification: blood culture positive; organism not provided in this clarification.",
 unavailable: "Clinician clarification: blood culture result unavailable or unknown; do not interpret as negative.",
};
const SEPSIS = /\b(?:sepsis|septic shock|septicemia|septicaemia)\b|ภาวะติดเชื้อในกระแสเลือด|ติดเชื้อในกระแสเลือด/i;
const NEGATED_SEPSIS = /(?:no|not|without|ruled out|negative for)\s+(?:evidence of\s+)?(?:sepsis|septic shock)|(?:sepsis|septic shock)\s+(?:ruled out|excluded)|ไม่พบภาวะติดเชื้อในกระแสเลือด|ไม่มีภาวะติดเชื้อในกระแสเลือด/i;
const CULTURE = /\b(?:blood\s*(?:culture|C\s*\/\s*S)|hemoculture|haemoculture|H\s*\/\s*C)\b|เพาะเชื้อ(?:ใน)?เลือด/i;
const CULTURE_NEGATIVE = /\b(?:no growth|negative|not detected)\b|ไม่ขึ้น|ไม่พบเชื้อ|ไม่เจริญ/i;
const CULTURE_POSITIVE = /\b(?:positive|grew|growth of|isolated)\b|ขึ้นเชื้อ|พบเชื้อ/i;
const CULTURE_PENDING = /\b(?:pending|awaiting|in progress|not yet available|preliminary|no growth to date)\b|ยังไม่ออก|รอผล/i;
const CULTURE_UNAVAILABLE = /\b(?:unknown|unavailable|not done|not sent|not collected)\b|ไม่ทราบ|ไม่มีผล|ไม่ได้ส่ง|ไม่ได้ตรวจ/i;
const LOCAL_SOURCE = /\b(?:pneumonia|(?:acute )?pyelonephritis|urinary tract infection|UTI|cellulitis|cholangitis|intra[- ]abdominal infection)\b|ปอดอักเสบ|กรวยไตอักเสบ|ติดเชื้อทางเดินปัสสาวะ/i;
const IN_HOSPITAL = /\b(?:hospital[- ]acquired|nosocomial|developed after admission|new onset during admission)\b|เกิดหลังรับไว้|เกิดระหว่างนอนโรงพยาบาล/i;
export function cultureStatusForSepsis(text:string):CultureStatus {
 const lines=text.split(/\r?\n|;/).filter(Boolean);
 const relevant=lines.some(l=>SEPSIS.test(l)&&!NEGATED_SEPSIS.test(l));
 if(!relevant)return "not_relevant";
 const cultureLines=lines.filter(l=>CULTURE.test(l));
 if(!cultureLines.length)return "missing";
 const statuses=new Set<CultureStatus>();
 for(const line of cultureLines){
  // Only use the blood-culture clause; avoid borrowing urine/sputum result.
  const after=line.slice((line.search(CULTURE))).split(/\b(?:urine|sputum|wound|stool)\s*culture\b/i)[0];
  if(CULTURE_UNAVAILABLE.test(after))statuses.add("unavailable");
  else if(CULTURE_PENDING.test(after))statuses.add("pending");
  else if(CULTURE_NEGATIVE.test(after)&&CULTURE_POSITIVE.test(after.replace(/ไม่พบเชื้อ/g,"")))statuses.add("unclear");
  else if(CULTURE_NEGATIVE.test(after))statuses.add("negative");
  else if(CULTURE_POSITIVE.test(after))statuses.add("positive");
  else statuses.add("unclear");
 }
 return statuses.size===1?[...statuses][0]:"unclear";
}
export function shouldAskBloodCulture(text:string):boolean {
 if (/^Clinician clarification: blood culture /im.test(text)) return false;
 return ["missing","unclear"].includes(cultureStatusForSepsis(text));
}
export const CLINICAL_REVIEW_TEXT={
 DX_REVIEW_SEPSIS_CULTURE_MISSING:"Sepsis coding review: blood culture result not documented; verify result before final coding where relevant. Missing does not mean negative.",
 DX_REVIEW_SEPSIS_CULTURE_PENDING:"Sepsis coding review: blood culture result is pending; preserve uncertainty and confirm when available. Do not delay clinical care.",
 DX_REVIEW_SEPSIS_CULTURE_UNCLEAR:"Sepsis coding review: blood culture status unavailable, unclear or conflicting; do not interpret as negative or infer an organism.",
 DX_REVIEW_SEPSIS_PRINCIPAL_SOURCE:"Principal review: documented sepsis and possible localized source plus positive blood culture; verify physician-confirmed source/organism, admission timing and applicable Thai SCG before considering source as principal and sepsis as comorbidity. No automatic swap.",
 DX_REVIEW_SEPSIS_DIAGNOSIS_CLARIFY:"Diagnosis clarification: review documented sepsis/source and final diagnosis, onset and supporting evidence; consider coding review with clinician only. Do not add unsupported diagnoses.",
 DX_REVIEW_SEPSIS_ONSET:"Diagnosis clarification: possible hospital-acquired/new in-hospital sepsis; review onset and admission indication; do not promote automatically to principal.",
} as const;
export type ClinicalReviewId=keyof typeof CLINICAL_REVIEW_TEXT;
export function sepsisClinicalReview(text:string,principalText:string,joinedDiagnoses:string){
 const cultureStatus=cultureStatusForSepsis(text);
 const ids:ClinicalReviewId[]=[];
 if(cultureStatus==="missing")ids.push("DX_REVIEW_SEPSIS_CULTURE_MISSING");
 else if(cultureStatus==="pending")ids.push("DX_REVIEW_SEPSIS_CULTURE_PENDING");
 else if(cultureStatus==="unclear"||cultureStatus==="unavailable")ids.push("DX_REVIEW_SEPSIS_CULTURE_UNCLEAR");
 if(cultureStatus!=="not_relevant"){
  const local=text.split(/\r?\n|;/).some(l=>LOCAL_SOURCE.test(l)&&!/(?:history of|past history|previously resolved|no evidence of|ruled out|negative for|ไม่พบ|ประวัติเคยเป็น)/i.test(l));
  const onset=IN_HOSPITAL.test(text);
  if(onset)ids.push("DX_REVIEW_SEPSIS_ONSET");
  else if(local&&cultureStatus==="positive"&&SEPSIS.test(principalText))ids.push("DX_REVIEW_SEPSIS_PRINCIPAL_SOURCE");
  if(local&&!LOCAL_SOURCE.test(joinedDiagnoses))ids.push("DX_REVIEW_SEPSIS_DIAGNOSIS_CLARIFY");
 }
 return {cultureStatus,advisories:ids.map(id=>({id,severity:"review" as const,message:CLINICAL_REVIEW_TEXT[id]}))};
}
export const THAI_PRINCIPAL_REVIEW_INSTRUCTIONS = [
 "Thai principal diagnosis: evaluate admission reason, after-study documented diagnosis, source, onset, evidence and applicable edition. In generation ONLY, choose a single supported draft principal; no change to existing clinician-authored or confirmed blocks. Recalculation preserves edited blocks and flags only.",
 "MoPH SCG 2017 p.27 describes localized infection (e.g. acute pyelonephritis or pneumonia) with physician-confirmed source-related sepsis and positive blood culture: review source as principal and organism-specific sepsis as comorbidity under the applicable Thai edition. Use this as a conditional example, not universally current guidance; do not force a swap if source, attribution, onset or edition is unclear. A new hospital-acquired condition must not replace the admission reason solely because it is severe.",
 "Missing, pending or unknown blood culture is NOT a negative result. Neither positive culture alone nor SIRS/organ dysfunction alone establishes sepsis; do not infer an organism or add diagnosis from labs. A negative culture alone does not exclude clinically documented sepsis. Flag missing/uncertain evidence for physician review; never delay care or invent results.",
 "For possible principal change or omitted diagnosis, explain the evidence and missing evidence in warnings, without adding patient-identifying details, inventing diagnoses, optimizing financial RW, or ordering tests. Suggest clinician clarify actual chart, never alter original documentation automatically.",
] as const;

/** User-confirmed workspace action only, not model or API auto-mutation. */
export function swapExistingPrincipal<T extends {text:string;bucket:string}>(items: T[], candidate:string): T[]|null {
 const norm=(v:string)=>v.trim().replace(/\s+/g," ").toLowerCase();
 const prior=items.filter(d=>d.bucket==="principal");
 const matches=items.filter(d=>norm(d.text)===norm(candidate));
 if(prior.length!==1||matches.length!==1||matches[0].bucket!=="comorbidity")return null;
 return items.map(d=>d===prior[0]?{...d,bucket:"comorbidity"}:d===matches[0]?{...d,bucket:"principal"}:{...d});
}
