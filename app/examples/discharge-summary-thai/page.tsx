import type { Metadata } from "next";
import Link from "next/link";

const TITLE = "ตัวอย่างสรุปจำหน่ายภาษาไทย พร้อมแยก ICD-10 | DischargeX";
const DESCRIPTION = "ดูตัวอย่างผลสรุปชาร์ต DischargeX จากเคสสมมติ แยก Principal Diagnosis, Comorbidity, Complication, Other Diagnosis, External Cause, ICD-9 และข้อมูลวันรับ–จำหน่าย";
const CANONICAL = "https://dischargex.net/examples/discharge-summary-thai";
const GUEST_DEMO = "/app/guest?tutorial=1";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: CANONICAL, siteName: "DischargeX", locale: "th_TH", type: "article" },
  twitter: { card: "summary", title: TITLE, description: DESCRIPTION },
};

const empty = "ไม่มีรายการในเคสนี้";

const coding = [
  { key: "principal_dx", label: "Principal Diagnosis", thai: "การวินิจฉัยหลัก", text: "Community-acquired pneumonia of unspecified organism", code: "J18.9" },
  { key: "comorbidity", label: "Comorbidity", thai: "โรคร่วม", text: "Essential hypertension", code: "I10" },
  { key: "complication", label: "Complication", thai: "ภาวะที่เกิดระหว่างนอนโรงพยาบาล", text: "Hypokalemia", code: "E87.6" },
  { key: "other_diag", label: "Other Diagnosis", thai: "การวินิจฉัยอื่น", text: empty, code: "" },
  { key: "external_cause", label: "External Cause", thai: "สาเหตุภายนอก", text: empty, code: "" },
] as const;

const clinical = [
  { key: "admit_date", label: "Admit Date", thai: "วันรับไว้รักษา", text: "16/02/2569" },
  { key: "discharge_date", label: "Discharge Date", thai: "วันจำหน่าย", text: "19/02/2569" },
  { key: "final_diag", label: "Final Diagnosis", thai: "สรุปการวินิจฉัยเมื่อจำหน่าย", text: "Community-acquired pneumonia of unspecified organism, Essential hypertension, Hypokalemia" },
  { key: "investigations", label: "Investigations", thai: "การตรวจ", text: "CBC, chest X-ray พบฝ้าที่ปอดขวาส่วนล่าง, serum electrolytes พบ K ลดจาก 3.8 เป็น 3.1 mmol/L ระหว่างนอน รพ. และเป็น 3.7 mmol/L หลังให้โพแทสเซียม" },
  { key: "treatment", label: "Treatment", thai: "การรักษา", text: "ให้ ceftriaxone ทางหลอดเลือดดำ เปลี่ยนเป็นยารับประทานเมื่ออาการดีขึ้น ติดตามความดันและให้ยาประจำเดิม ให้โพแทสเซียมทดแทนและตรวจซ้ำ" },
  { key: "outcome", label: "Outcome", thai: "ผลการรักษา", text: "Improved · ไม่มีไข้ รับประทานได้ แพทย์อนุญาตให้กลับบ้าน" },
  { key: "follow_up", label: "Follow-up", thai: "นัดติดตาม", text: "นัดคลินิกอายุรกรรม 1 สัปดาห์เพื่อประเมินอาการ ไข้ ไอ และทบทวนระดับโพแทสเซียม" },
  { key: "home_med", label: "Home Medication", thai: "ยากลับบ้าน", text: "Amoxicillin/clavulanate ตามใบสั่งยาจำหน่าย และ amlodipine ขนาดเดิมตามบัญชียากลับบ้านในเคสสมมติ" },
] as const;

function FieldLabel({ label, thai }: { label: string; thai: string }) {
  return (
    <>
      <span className="font-semibold text-slate-100">{label}</span>
      <span className="block text-xs leading-5 text-slate-400">{thai}</span>
    </>
  );
}

export default function ThaiDischargeSummaryExamplePage() {
  return (
    <main className="min-h-screen bg-[#081120] px-4 py-8 text-slate-100 sm:py-12">
      <article className="mx-auto max-w-5xl space-y-6">
        <nav aria-label="เส้นทางนำทาง" className="text-sm text-slate-300">
          <Link className="text-cyan-300 underline underline-offset-4" href="/summary-charge">คู่มือสรุปชาร์ต</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page">ตัวอย่างสรุปจำหน่าย</span>
        </nav>

        <header className="rounded-3xl border border-cyan-800/70 bg-slate-900 p-5 sm:p-8">
          <p className="text-sm font-semibold text-cyan-300">เคสสมมติ · ปอดอักเสบ · ผู้ป่วยใน</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">ตัวอย่างสรุปจำหน่ายภาษาไทย พร้อมแยก ICD-10</h1>
          <p className="mt-4 max-w-3xl leading-7 text-slate-200">DischargeX จัดผลสรุปจาก Order Sheet เป็นช่องสำหรับทบทวนและคัดลอก แยกกลุ่มวินิจฉัยและรหัสออกจากวันที่รับ–จำหน่าย การตรวจ การรักษา นัดติดตาม และยากลับบ้าน</p>
          <a className="mt-4 inline-block rounded text-cyan-300 underline underline-offset-4 focus-visible:outline focus-visible:outline-cyan-300" href="#summary-example">ข้ามไปดูผลลัพธ์ตามช่องของ DischargeX</a>
        </header>

        <details className="rounded-2xl border border-slate-700 bg-slate-900/80 p-5 sm:p-6">
          <summary className="cursor-pointer font-semibold text-slate-100">ดูบันทึกต้นทางจาก Order Sheet สมมติ</summary>
          <dl className="mt-4 space-y-3 text-sm leading-7 text-slate-200">
            <div><dt className="font-semibold">16/02/2569 · แรกรับ</dt><dd>ไข้ ไอ ภาพรังสีทรวงอกพบฝ้าที่ปอดขวาส่วนล่าง แพทย์วินิจฉัยปอดอักเสบจากชุมชน ไม่ระบุเชื้อ ส่ง CBC และ electrolytes; K 3.8 mmol/L ให้ ceftriaxone ทางหลอดเลือดดำ ผู้ป่วยมีความดันโลหิตสูงเดิม ติดตามความดันและให้ amlodipine ต่อ</dd></div>
            <div><dt className="font-semibold">17/02/2569 · ระหว่างรักษา</dt><dd>ตรวจ K ได้ 3.1 mmol/L แพทย์บันทึก hypokalemia ให้โพแทสเซียมทดแทนและตรวจซ้ำได้ 3.7 mmol/L ไม่ระบุสาเหตุของภาวะนี้</dd></div>
            <div><dt className="font-semibold">19/02/2569 · วันจำหน่าย</dt><dd>อาการดีขึ้น ไม่มีไข้ รับประทานได้ แพทย์อนุญาตให้กลับบ้าน ใบสั่งยาจำหน่ายระบุ amoxicillin/clavulanate และ amlodipine ขนาดเดิม นัดคลินิกอายุรกรรม 1 สัปดาห์เพื่อประเมินอาการและทบทวนระดับโพแทสเซียม</dd></div>
          </dl>
        </details>

        <section id="summary-example" aria-labelledby="result-label" className="scroll-mt-20 rounded-2xl border border-cyan-800/80 bg-slate-900 p-5 sm:p-6">
          <h2 id="result-label" className="text-2xl font-semibold">ตัวอย่างผลลัพธ์ตามช่องของ DischargeX</h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">ตัวอย่างที่จัดตามลำดับช่องในโปรแกรม ไม่ใช่ผลจากการส่งข้อมูลผู้ป่วยจริง</p>

          <h3 className="mt-6 text-lg font-semibold text-cyan-300">กลุ่มวินิจฉัยและรหัส ICD-10</h3>
          <dl className="mt-3 divide-y divide-slate-700 rounded-xl border border-slate-700 text-sm">
            {coding.map(({ key, label, thai, text, code }) => (
              <div key={key} data-output-field={key} className="grid gap-2 p-3 sm:grid-cols-[minmax(11rem,0.42fr)_1fr_auto] sm:items-start">
                <dt><FieldLabel label={label} thai={thai} /></dt>
                <dd className="text-slate-200">{text}</dd>
                {code ? <dd className="text-cyan-200"><code className="rounded bg-cyan-950/80 px-2 py-1">{code}</code></dd> : null}
              </div>
            ))}
          </dl>
          <dl className="mt-3 rounded-xl border border-slate-700 text-sm">
            <div data-output-field="icd9" className="grid gap-2 p-3 sm:grid-cols-[minmax(11rem,0.42fr)_1fr_auto] sm:items-start">
              <dt><FieldLabel label="ICD-9" thai="รหัสหัตถการ ICD-9-CM" /></dt>
              <dd className="text-slate-200">Injection of antibiotic</dd>
              <dd className="text-cyan-200"><code className="rounded bg-cyan-950/80 px-2 py-1">99.21</code></dd>
            </div>
          </dl>

          <h3 className="mt-6 text-lg font-semibold text-cyan-300">ข้อมูลการรับไว้รักษาและจำหน่าย</h3>
          <dl className="mt-3 divide-y divide-slate-700 rounded-xl border border-slate-700 text-sm">
            {clinical.map(({ key, label, thai, text }) => (
              <div key={key} data-output-field={key} className="grid gap-2 p-3 sm:grid-cols-[minmax(11rem,0.42fr)_1fr] sm:items-start">
                <dt><FieldLabel label={label} thai={thai} /></dt>
                <dd className="leading-6 text-slate-200">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="demo-label" className="rounded-2xl border border-cyan-800/70 bg-cyan-950/35 p-5 sm:p-6">
          <h2 id="demo-label" className="text-xl font-semibold">ลองใช้หน้าสรุปชาร์ตของ DischargeX</h2>
          <p className="mt-2 text-sm leading-6 text-slate-200">เดโมไม่ต้องสมัคร และใช้ผลตัวอย่างจากบทเรียน ไม่ต้องกรอกข้อมูลผู้ป่วยจริง</p>
          <Link href={GUEST_DEMO} className="mt-4 inline-flex rounded-xl bg-cyan-300 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-200 focus-visible:outline focus-visible:outline-cyan-300 focus-visible:outline-offset-4">เปิดเดโมสรุปชาร์ต</Link>
        </section>

        <p className="rounded-2xl border border-slate-700 p-5 text-sm leading-6 text-slate-300">รหัสและรายการยาแสดงเพื่ออธิบายรูปแบบผลลัพธ์ ไม่ใช่คำแนะนำรักษาหรือผลจัดกลุ่มอย่างเป็นทางการ ก่อนใช้จริงให้ตรวจเวชระเบียน ใบสั่งยา และแนวทางรหัสของหน่วยงาน</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-cyan-300">
          <Link className="underline underline-offset-4" href="/knowledge/pneumonia">ทบทวน Pneumonia ICD-10</Link>
          <Link className="underline underline-offset-4" href="/summary-charge">กลับไปคู่มือสรุปชาร์ต</Link>
        </div>
      </article>
    </main>
  );
}
