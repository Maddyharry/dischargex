import {describe,it,expect} from "vitest";
import {cultureStatusForSepsis,shouldAskBloodCulture,sepsisClinicalReview,swapExistingPrincipal,THAI_PRINCIPAL_REVIEW_INSTRUCTIONS,CULTURE_ANSWER_TEXT} from "../lib/discharge-engine/principal-clinical-review";
describe("Thai evidence-first sepsis and principal review",()=>{
 it("does not ask for unrelated diagnosis",()=>expect(shouldAskBloodCulture("Asthma with fever")).toBe(false));
 it("does not ask for negated sepsis",()=>expect(cultureStatusForSepsis("No sepsis. Pneumonia.")).toBe("not_relevant"));
 it("asks when absent, doesn't mistake urine culture as blood",()=>{expect(cultureStatusForSepsis("Sepsis\nUrine culture positive")).toBe("missing");expect(shouldAskBloodCulture("Possible sepsis")).toBe(false);expect(shouldAskBloodCulture("Dx: Sepsis\nBlood culture sent")).toBe(true)});
 it("distinguishes pending, negative and positive",()=>{expect(cultureStatusForSepsis("Sepsis\nBlood culture pending")).toBe("pending");expect(cultureStatusForSepsis("Sepsis\nBlood culture no growth")).toBe("negative");expect(cultureStatusForSepsis("Sepsis\nBlood culture positive; urine culture negative")).toBe("positive");expect(shouldAskBloodCulture("Sepsis\nBlood culture negative")).toBe(false)});
 it("preliminary no growth, pending rather than final negative",()=>expect(cultureStatusForSepsis("Sepsis\nBlood culture no growth to date")).toBe("pending"));
 it("does not infer negative from unavailable",()=>expect(cultureStatusForSepsis("Sepsis\n"+CULTURE_ANSWER_TEXT.unavailable)).toBe("unavailable"));
 it("does not ask again when clinician explicitly proceeds unknown",()=>expect(shouldAskBloodCulture("Sepsis\nBlood culture status unclear\n"+CULTURE_ANSWER_TEXT.unavailable)).toBe(false));
 it("does not suggest localized principal for historical source only",()=>expect(sepsisClinicalReview("Sepsis\nHistory of pneumonia\nBlood culture positive","Sepsis","Sepsis").advisories.map(a=>a.id)).not.toContain("DX_REVIEW_SEPSIS_PRINCIPAL_SOURCE"));
 it("conflicting culture results stay unclear",()=>expect(cultureStatusForSepsis("Sepsis\nBlood culture positive\nBlood culture negative")).toBe("unclear"));
 it("known localized source and positive blood culture gives conditional principal review not swap",()=>{const r=sepsisClinicalReview("Sepsis due to acute pyelonephritis\nBlood culture positive","Sepsis","Sepsis, acute pyelonephritis");expect(r.advisories.map(a=>a.id)).toContain("DX_REVIEW_SEPSIS_PRINCIPAL_SOURCE");expect(r.advisories.every(a=>a.severity==="review")).toBe(true)});
 it("in-hospital onset does not recommend principal source swap",()=>{const r=sepsisClinicalReview("Hospital-acquired sepsis\nPneumonia\nBlood culture positive","Sepsis","Pneumonia");expect(r.advisories.map(a=>a.id)).toContain("DX_REVIEW_SEPSIS_ONSET");expect(r.advisories.map(a=>a.id)).not.toContain("DX_REVIEW_SEPSIS_PRINCIPAL_SOURCE")});
 it("missing possible source warns to clarify, not add diagnosis",()=>expect(sepsisClinicalReview("Dx: Sepsis, pneumonia\nBlood culture pending","Sepsis","Sepsis").advisories.map(a=>a.id)).toContain("DX_REVIEW_SEPSIS_DIAGNOSIS_CLARIFY"));
 it("user confirmed switch preserves old principal and unrelated items without duplicate",()=>{const items=[{text:"Sepsis",bucket:"principal"},{text:"Pneumonia",bucket:"comorbidity"},{text:"AKI",bucket:"complication"}];const before=structuredClone(items);expect(swapExistingPrincipal(items,"Pneumonia")).toEqual([{text:"Sepsis",bucket:"comorbidity"},{text:"Pneumonia",bucket:"principal"},{text:"AKI",bucket:"complication"}]);expect(items).toEqual(before)});
 it("does not swap unlisted or complication or multiple principal candidates",()=>{const items=[{text:"Sepsis",bucket:"principal"},{text:"AKI",bucket:"complication"}];expect(swapExistingPrincipal(items,"Pneumonia")).toBeNull();expect(swapExistingPrincipal(items,"AKI")).toBeNull();expect(swapExistingPrincipal([...items,{text:"Pneumonia",bucket:"principal"},{text:"UTI",bucket:"comorbidity"}],"UTI")).toBeNull()});
 it("requires affirmative diagnosis and specimen collection, not order or screening",()=>{
  for(const raw of ["Pneumonia\nBlood culture sent","Possible sepsis\nBlood culture sent","r/o sepsis\nH/C sent","DDx: sepsis\nBlood culture collected","History of sepsis\nBlood culture sent","Sepsis ruled out\nBlood culture drawn","No evidence of sepsis\nBlood culture sent","Sepsis screening protocol\nBlood culture sent","Dx: sepsis?\nBlood culture sent","สงสัย sepsis\nส่ง H/C","ประวัติ sepsis\nส่ง H/C","Dx: Sepsis\nBlood culture ordered","Dx: Sepsis\nH/C x2","Dx: Sepsis\nUrine culture sent","Dx: Sepsis","โรคอื่น ไม่มี sepsis\nส่ง H/C"])
   expect(shouldAskBloodCulture(raw),raw).toBe(false);
  for(const raw of ["Dx: sepsis\nBlood culture sent","Assessment: septic shock\nBlood culture collected x2 sets","Sepsis due to pneumonia\nSent blood culture","วินิจฉัย: sepsis\nส่ง H/C","Dx: sepsis\nBlood culture x2 sets sent","Sepsis\nH/C เก็บแล้ว"])
   expect(shouldAskBloodCulture(raw),raw).toBe(true);
 });
 it("explicit culture not performed differs from missing and does not warn or ask",()=>{
  for(const raw of ["Dx: Sepsis\nBlood culture not ordered","Dx: Sepsis\nNo blood culture sent","Dx: Sepsis\nBlood culture not done","Dx: Sepsis\nไม่ได้ส่ง H/C","Dx: Sepsis\nH/C ไม่ได้ตรวจ"]){
   expect(cultureStatusForSepsis(raw),raw).toBe("not_performed");expect(shouldAskBloodCulture(raw),raw).toBe(false);
   expect(sepsisClinicalReview(raw,"Sepsis","Sepsis").advisories).toEqual([]);
  }
  expect(cultureStatusForSepsis("Dx: Sepsis")).toBe("missing");expect(shouldAskBloodCulture("Dx: Sepsis")).toBe(false);
 });
 it("known result, pending, conflicting result or species text never forces popup",()=>{
  for(const raw of ["Dx: Sepsis\nBlood culture negative","Dx: Sepsis\nBlood culture positive","Dx: Sepsis\nBlood culture pending","Dx: Sepsis\nBlood culture no growth to date","Dx: Sepsis\nBlood culture positive\nBlood culture negative","Dx: Sepsis\nBlood culture E. coli","Dx: Sepsis\nBlood culture sent\nBlood culture positive","Dx: Sepsis\nBlood culture unknown","Dx: Sepsis\nBlood culture positive urine culture negative"])
   expect(shouldAskBloodCulture(raw),raw).toBe(false);
 });
 it("does not prompt again on same case, even when sent status remains",()=>{const raw="Dx: sepsis\nBlood culture sent";expect(shouldAskBloodCulture(raw,false)).toBe(true);expect(shouldAskBloodCulture(raw,true)).toBe(false)});
 it("conflicting sepsis statements suppress popup",()=>expect(shouldAskBloodCulture("Dx: Sepsis\nSepsis ruled out\nBlood culture sent")).toBe(false));
 it("prompt preserves clinician edits and refuses fabricated culture/financial choice",()=>{const p=THAI_PRINCIPAL_REVIEW_INSTRUCTIONS.join(" ");expect(p).toContain("Recalculation preserves");expect(p).toContain("Missing, pending, not performed or unknown");expect(p).toContain("not universally current guidance");expect(p).toContain("never alter original documentation")});
});
