import { getBoostPassesRequired } from "./boost-policy";

/** Keep the client estimate aligned with the server's pre-OCR estimate. */
export function getSummaryCreditRequirement(input: {
  orderSheetLength: number;
  otherLength: number;
  imageCount?: number;
}): number {
  return getBoostPassesRequired({
    totalInputChars: Math.max(0, input.orderSheetLength) + Math.max(0, input.otherLength),
    imageCount: input.imageCount,
  });
}

export function buildSummaryCreditConfirmation(input: {
  requiredCredits: number;
  useBoost: boolean;
}): string | null {
  if (input.requiredCredits !== 2) return null;
  if (!input.useBoost) {
    return [
      "เคสนี้ยาว/มีรูป จัดอยู่ในระดับ 2 เครดิต",
      "การใช้งานจริงอาจนับตามโควตารายวัน วงเงิน AI หรือเงื่อนไขแพ็กเกจที่กำลังใช้งาน",
      "ต้องการดำเนินการต่อหรือไม่?",
    ].join("\n");
  }
  return [
    "เคสนี้ยาว/มีรูป ใช้ 2 เครดิต",
    "ระบบจะใช้ Boost 2 สิทธิ์กับการสร้างสรุปครั้งนี้",
    "จะหักเมื่อสร้างสรุปสำเร็จเท่านั้น หากการสร้างล้มเหลวจะไม่ตัดเครดิต/Boost",
    "ต้องการดำเนินการต่อหรือไม่?",
  ].join("\n");
}
