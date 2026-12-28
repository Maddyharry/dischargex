"use client";
import React from "react";
import type { CultureAnswer } from "@/lib/discharge-engine/principal-clinical-review";

export const CULTURE_OPTIONS: ReadonlyArray<readonly [CultureAnswer,string]> = [
  ["negative","ไม่พบเชื้อ"],
  ["positive","พบเชื้อ"],
  ["pending","ผลยังไม่ออก"],
  ["unavailable","ไม่ทราบ / สรุปต่อ"],
];
export function CultureReviewQuestion({disabled,onAnswer,onCancel}:{disabled:boolean;onAnswer:(value:CultureAnswer)=>void;onCancel:()=>void}) {
 return <section role="dialog" aria-label="ทบทวนผลเพาะเชื้อในเลือด" className="mb-3 rounded-xl border border-amber-500/50 p-4 text-sm">
  <p className="font-semibold text-amber-200">พบการวินิจฉัย Sepsis และหลักฐานส่ง Blood culture แต่ยังไม่พบผล</p>
  <p className="mt-1 text-slate-300">เลือกผลที่ทราบจริงเพื่อช่วยทบทวนรหัส หรือดำเนินการต่อหากยังไม่ทราบ ไม่ต้องชะลอการรักษา หากทราบชนิดเชื้อ กรุณาระบุใน Other / Extra Clinical Text ด้วย</p>
  <div className="mt-3 flex flex-wrap gap-2">
   {CULTURE_OPTIONS.map(([value,label])=>(
    <button key={value} type="button" className="rounded-lg border border-slate-500 px-3 py-2" disabled={disabled} onClick={()=>onAnswer(value)}>{label}</button>
   ))}
   <button type="button" className="rounded-lg border border-slate-600 px-3 py-2" onClick={onCancel}>กลับไปแก้ข้อมูล</button>
  </div>
 </section>;
}
