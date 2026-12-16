import type { Metadata } from "next";
import Link from "next/link";

const TITLE = "ตัวอย่างสรุปจำหน่ายภาษาไทย (Discharge Summary) | DischargeX";
const DESCRIPTION = "ดูตัวอย่างสรุปจำหน่ายผู้ป่วยในภาษาไทยจากเคสสมมติปอดอักเสบ เทียบก่อนและหลังสรุป พร้อมเช็กลิสต์และลิงก์ลองเดโมเดิมแบบไม่ต้องสมัคร";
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
          <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">ตัวอย่างสรุปจำหน่ายภาษาไทย</h1>
          <p className="mt-4 max-w-2xl leading-7 text-slate-200">ดูว่าข้อมูลจากบันทึกแรกรับ บันทึกระหว่างรักษา และแผนวันกลับบ้าน รวมเป็น Discharge Summary ที่อ่านต่อได้อย่างไร โดยไม่เติมข้อมูลที่ไม่มีในชาร์ต</p>
          <a className="mt-4 inline-block rounded text-cyan-300 underline underline-offset-4 focus-visible:outline focus-visible:outline-cyan-300" href="#summary-example">ข้ามไปอ่านตัวอย่างสรุป</a>
        </header>
        <div className="grid gap-5 lg:grid-cols-2">
          <section aria-labelledby="raw-label" className="min-w-0 rounded-2xl border border-slate-700 bg-slate-900/80 p-5 sm:p-6">
            <p className="text-xs font-semibold text-slate-300">01 · ก่อนสรุป</p>
            <h2 id="raw-label" className="mt-1 text-xl font-semibold">บันทึกต้นทาง</h2>
            <dl className="mt-4 space-y-3 text-sm leading-7 text-slate-200">
              <div><dt className="font-semibold">แรกรับ</dt><dd>ไข้และไอ 3 วัน ภาพรังสีทรวงอกพบฝ้าที่ปอดขวาส่วนล่าง แพทย์บันทึกว่าปอดอักเสบ ไม่ระบุเชื้อ</dd></div>
              <div><dt className="font-semibold">ระหว่างรักษา</dt><dd>ได้รับยาปฏิชีวนะ ไข้ลดลงและไอลดลง ผลเพาะเชื้อเสมหะยังไม่ออก</dd></div>
              <div><dt className="font-semibold">วันจำหน่าย</dt><dd>ไม่มีไข้ รับประทานได้ แพทย์อนุญาตให้กลับบ้าน ให้ยาตามใบสั่งยากลับบ้าน นัด 1 สัปดาห์เพื่อประเมินอาการและทบทวนผลเพาะเชื้อ ให้กลับมาก่อนนัดหากไข้กลับหรือหอบมากขึ้น</dd></div>
            </dl>
          </section>
          <section id="summary-example" aria-labelledby="summary-label" className="min-w-0 scroll-mt-20 rounded-2xl border border-cyan-800/80 bg-slate-900 p-5 sm:p-6">
            <p className="text-xs font-semibold text-cyan-300">02 · หลังสรุป</p>
            <h2 id="summary-label" className="mt-1 text-xl font-semibold">ตัวอย่าง Discharge Summary</h2>
            <dl className="mt-4 space-y-3 text-sm leading-7 text-slate-200">
              <div><dt className="font-semibold">การวินิจฉัยหลัก</dt><dd>ปอดอักเสบ ไม่ระบุเชื้อ</dd></div>
              <div><dt className="font-semibold">เหตุที่รับไว้และการรักษา</dt><dd>ไข้และไอ 3 วัน ภาพรังสีทรวงอกพบฝ้าที่ปอดขวาส่วนล่าง ได้รับยาปฏิชีวนะ อาการไข้และไอลดลง</dd></div>
              <div><dt className="font-semibold">สภาพและแผนเมื่อกลับบ้าน</dt><dd>ไม่มีไข้ รับประทานได้ แพทย์อนุญาตให้กลับบ้าน ใช้ยาตามใบสั่งยากลับบ้าน</dd></div>
              <div><dt className="font-semibold">ผลที่ยังรอและการติดตาม</dt><dd>รอผลเพาะเชื้อเสมหะ นัด 1 สัปดาห์เพื่อประเมินอาการและทบทวนผล ให้กลับมาก่อนนัดหากไข้กลับหรือหอบมากขึ้น</dd></div>
            </dl>
          </section>
        </div>
        <section aria-labelledby="demo-label" className="rounded-2xl border border-cyan-800/70 bg-cyan-950/35 p-5 sm:p-6">
          <h2 id="demo-label" className="text-xl font-semibold">อยากลองขั้นตอนสรุปชาร์ตด้วยตัวเอง?</h2>
          <p className="mt-2 text-sm leading-6 text-slate-200">เข้าเดโม DischargeX ได้เลย ไม่ต้องสมัคร ไม่ต้องใส่ข้อมูลผู้ป่วยจริง</p>
          <Link href={GUEST_DEMO} className="mt-4 inline-flex rounded-xl bg-cyan-300 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-200 focus-visible:outline focus-visible:outline-cyan-300 focus-visible:outline-offset-4">ลองเดโมสรุปชาร์ต</Link>
        </section>
        <section aria-labelledby="chart-checklist" className="rounded-2xl border border-slate-700 p-5 sm:p-6">
          <h2 id="chart-checklist" className="text-xl font-semibold">ก่อนนำสรุปไปใช้จริง ตรวจ 3 จุด</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-7 text-slate-200">
            <li>การวินิจฉัยตรงกับบันทึกแพทย์ ไม่เติมชื่อเชื้อหรือภาวะแทรกซ้อนที่ไม่ได้ระบุ</li>
            <li>ชื่อยา ขนาดยา และระยะเวลาตามใบสั่งยาจริง ตัวอย่างนี้ไม่ได้แสดงรายละเอียดดังกล่าว</li>
            <li>ผลตรวจที่ยังค้าง วันนัด และผู้รับผิดชอบติดตามชัดเจนตามแผนจริง</li>
          </ol>
          <p className="mt-3 text-sm leading-6 text-slate-300">ตัวอย่างนี้เขียนขึ้นเพื่อสาธิตรูปแบบบันทึก ไม่ใช่ข้อมูลผู้ป่วยจริง คำแนะนำการรักษา หรือแบบฟอร์มบังคับของหน่วยงาน</p>
        </section>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-cyan-300">
          <Link className="underline underline-offset-4" href="/knowledge/pneumonia">ทบทวน Pneumonia ICD-10</Link>
          <Link className="underline underline-offset-4" href="/summary-charge">กลับไปคู่มือสรุปชาร์ต</Link>
        </div>
      </article>
    </main>
  );
}
