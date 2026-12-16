import type { Metadata } from "next";
import Link from "next/link";

const TITLE = "Dyspnea ICD-10: หายใจลำบากใช้รหัส R06.0 เมื่อไร?";
const DESCRIPTION = "Dyspnea หรือหายใจลำบากตรงกับ R06.0 ใน WHO ICD-10 ดูตัวอย่างการเขียนสรุปชาร์ตเมื่อยังไม่ทราบสาเหตุ และลองเดโมโดยไม่ต้องสมัคร";
const CANONICAL = "https://dischargex.net/knowledge/dyspnea";
const WHO_CODE = "https://icd.who.int/browse10/2019/en/GetConcept?ConceptId=R06.0";
const WHO_CODING = "https://icd.who.int/browse10/Content/statichtml/ICD10Volume2_en_2019.pdf#page=173";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: CANONICAL, siteName: "DischargeX", locale: "th_TH", type: "article" },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

export default function DyspneaPage() {
  return (
    <main className="min-h-screen bg-[#081120] px-4 py-10 text-slate-100">
      <article className="mx-auto max-w-3xl space-y-6">
        <nav aria-label="เส้นทางนำทาง" className="text-sm text-slate-300">
          <Link href="/knowledge" className="text-cyan-300 underline underline-offset-4">คลังความรู้</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page">Dyspnea</span>
        </nav>
        <header className="rounded-3xl border border-cyan-900/70 bg-slate-900/80 p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-widest text-cyan-300">DischargeX · คู่มือทบทวนรหัส</p>
          <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{TITLE}</h1>
          <p className="mt-4 leading-7 text-slate-200">
            <strong>R06.0 คือ Dyspnoea หรืออาการหายใจลำบาก</strong> ใน WHO ICD-10
            ครอบคลุมคำว่า shortness of breath เป็นรหัสอาการ ไม่ใช่รหัสของโรคที่เป็นสาเหตุ
          </p>
          <div className="mt-5 border-t border-slate-700 pt-4">
            <Link href="/app/guest?tutorial=1" className="inline-flex rounded-xl bg-cyan-600 px-4 py-3 text-sm font-semibold text-white hover:bg-cyan-500">
              ลองสรุปชาร์ตด้วยเคสตัวอย่าง
            </Link>
            <p className="mt-2 text-sm text-slate-300">ไม่ต้องสมัคร ใช้เคสสมมติ ไม่ต้องกรอกข้อมูลผู้ป่วยจริง</p>
          </div>
        </header>
        <section aria-labelledby="dyspnea-use" className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
          <h2 id="dyspnea-use" className="text-xl font-semibold">ใช้ R06.0 เมื่อไร?</h2>
          <ul className="mt-3 list-disc space-y-3 pl-5 text-sm leading-7 text-slate-200">
            <li>ถ้าหายใจลำบากเป็นปัญหาหลักที่ได้รับการประเมิน และเมื่อจบการดูแลยังไม่มีการวินิจฉัยโรคที่เป็นสาเหตุ ให้ทบทวนการลงรหัสอาการตามเวชระเบียนและเกณฑ์ของหน่วยงาน</li>
            <li>ถ้าสรุปโรคที่เป็นสาเหตุได้แล้ว เช่น ปอดอักเสบ ให้ทบทวนรหัสโรคตามการวินิจฉัย อย่าใช้ R06.0 แทนโรคที่ยืนยันแล้ว หรือเพิ่มรหัสอาการโดยอัตโนมัติ</li>
          </ul>
          <div className="mt-5 rounded-xl bg-slate-800/60 p-4 text-sm leading-6 text-slate-200">
            <h3 className="font-semibold">ตัวอย่างข้อความในสรุปชาร์ต (เคสสมมติ)</h3>
            <p className="mt-1">หายใจลำบาก ได้รับการประเมินแล้ว แต่ยังไม่ทราบสาเหตุเมื่อสิ้นสุดการดูแลครั้งนี้</p>
          </div>
        </section>
        <section aria-labelledby="dyspnea-sources" className="rounded-2xl border border-slate-800 p-5 text-sm leading-7 text-slate-300">
          <h2 id="dyspnea-sources" className="font-semibold text-slate-100">แหล่งอ้างอิง</h2>
          <ul className="mt-2 list-disc pl-5">
            <li><a href={WHO_CODE} className="text-cyan-300 underline underline-offset-4">WHO ICD-10: R06.0 Dyspnoea</a></li>
            <li><a href={WHO_CODING} className="text-cyan-300 underline underline-offset-4">WHO ICD-10 Volume 2: การบันทึกเมื่อยังวินิจฉัยไม่ได้</a></li>
          </ul>
          <p className="mt-3">หน้านี้อ้างอิง WHO ICD-10 ไม่ใช่ ICD-10-CM ใช้เพื่อทบทวนการบันทึก ไม่ใช่คำวินิจฉัยหรือคำแนะนำการรักษา ให้ตรวจสอบฉบับรหัสและแนวทางของหน่วยงานก่อนใช้จริง</p>
        </section>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-cyan-300">
          <Link className="underline underline-offset-4" href="/knowledge/pneumonia">อ่านต่อ: Pneumonia ICD-10</Link>
          <Link className="underline underline-offset-4" href="/summary-charge">ดูวิธีสรุปชาร์ตและทบทวนรหัส</Link>
        </div>
      </article>
    </main>
  );
}
