import type { Metadata } from "next";
import Link from "next/link";

const PAGE_URL = "https://dischargex.net/icd10-review";
const PAGE_TITLE = "ทบทวน ICD-10 ก่อนลงสรุปชาร์จ: checklist และแนวทาง | DischargeX";
const PAGE_DESCRIPTION =
  "เช็กลิสต์ทบทวนรหัส ICD-10 กับหลักฐานในเวชระเบียน ก่อนนำไปใช้จริง";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/icd10-review" },
  keywords: [
    "ICD-10",
    "ทบทวน ICD-10",
    "coding เวชระเบียน",
    "สรุปชาร์จ",
    "Thai DRG",
    "เวชระเบียน IPD",
  ],
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "DischargeX",
    locale: "th_TH",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

function Icd10ReviewJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "ทำไมต้องทบทวน ICD-10 ก่อนลงสรุปชาร์จ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "รหัส ICD-10 ต้องสอดคล้องกับหลักฐานในเวชระเบียน การทบทวนก่อนลงช่วยลดความเสี่ยงจากรหัสกว้างเกินไป รหัสที่ไม่ตรงกับข้อเท็จจริงใน chart หรือการลงรหัสซ้ำซ้อนโดยไม่จำเป็น.",
            },
          },
          {
            "@type": "Question",
            name: "AI ช่วยทบทวน ICD-10 ได้อย่างไร?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "AI ช่วยเสนอแนวทางและ checklist จากข้อความที่ผู้ใช้วางเข้ามา แต่ผู้ตรวจรหัสหรือแพทย์ยังเป็นผู้ยืนยันความถูกต้องกับเวชระเบียนจริงก่อนใช้งาน.",
            },
          },
          {
            "@type": "Question",
            name: "ควรอ้างอิงเอกสารมาตรฐานใด?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "ควรอิงคู่มือหรือประกาศของหน่วยงานที่เกี่ยวข้อง (เช่น แนวทาง สปสช. หรือคู่มือ ICD-10 ที่หน่วยงานกำหนด) และบันทึกแหล่งอ้างอิงตามนโยบายของโรงพยาบาล.",
            },
          },
        ],
      },
      {
        "@type": "HowTo",
        name: "ขั้นตอนทบทวน ICD-10 ก่อนใช้งานจริง",
        step: [
          {
            "@type": "HowToStep",
            name: "ตรวจ Principal diagnosis กับ chart",
            text: "ยืนยันว่าชื่อโรคหลักสอดคล้องกับอาการ การตรวจ และการรักษาที่บันทึกไว้.",
          },
          {
            "@type": "HowToStep",
            name: "ตรวจ Comorbidity และ Complication",
            text: "แยกบทบาทโรคให้ชัด และมีหลักฐานสนับสนุนแต่ละรหัส.",
          },
          {
            "@type": "HowToStep",
            name: "ตรวจความจำเพาะของรหัส",
            text: "หลีกเลี่ยงรหัสกว้างเกินไปเมื่อ chart ระบุได้ชัดเจนกว่า และตรวจสอบกับคู่มือที่หน่วยงานใช้.",
          },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default function Icd10ReviewPage() {
  return (
    <main className="min-h-screen bg-[#081120] text-slate-100">
      <Icd10ReviewJsonLd />
      <section className="border-b border-white/10 bg-gradient-to-b from-slate-900/60 via-[#0a1628] to-[#081120]">
        <div className="mx-auto max-w-5xl px-4 py-14 md:py-16">
          <p className="inline-flex rounded-full border border-violet-500/40 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-100">
            คู่มือทบทวน ICD-10 สำหรับงาน IPD
          </p>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-white md:text-4xl">
            ทบทวน ICD-10 ก่อนลงสรุปชาร์จ
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            ตรวจว่ารหัสสอดคล้องกับหลักฐานและบทบาทของโรคในเวชระเบียน ก่อนยืนยันโดยผู้รับผิดชอบ
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/app"
              className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500"
            >
              ไปหน้าสรุปชาร์จ
            </Link>
            <Link
              href="/knowledge"
              className="rounded-xl border border-violet-500/50 bg-violet-500/10 px-5 py-2.5 text-sm font-semibold text-violet-100 transition hover:bg-violet-500/20"
            >
              คลังความรู้ทางคลินิก
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10">
        <h2 className="text-xl font-semibold text-white md:text-2xl">Checklist ทบทวน ICD-10</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-200">
          <li>รหัสหลักสอดคล้องกับ Principal diagnosis ในเวชระเบียน</li>
          <li>โรคร่วมและภาวะแทรกซ้อนมีหลักฐานสนับสนุนแยกจากโรคหลัก</li>
          <li>ไม่ใช้รหัสกว้างเกินความจำเป็นเมื่อ chart ระบุระดับที่เฉพาะเจาะจงได้</li>
          <li>ตรวจความสอดคล้องกับหัตถการและเอกสารอ้างอิงของหน่วยงาน</li>
        </ul>
      </section>

      <section id="principal-comorbidity" aria-labelledby="principal-comorbidity-heading" className="mx-auto max-w-5xl scroll-mt-24 px-4 pb-8">
        <div className="rounded-2xl border border-cyan-900/70 bg-slate-900/70 p-5 sm:p-6">
          <p className="text-xs font-medium tracking-wider text-cyan-300">CODING NOTE</p>
          <h2 id="principal-comorbidity-heading" className="mt-2 text-xl font-semibold text-white">โรคหลักกับโรคร่วม แยกอย่างไร?</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-200">
            <li><strong>Principal diagnosis:</strong> ภาวะที่หลังทบทวนข้อมูลแล้วเป็นเหตุหลักของการรับไว้รักษาครั้งนั้น ไม่ใช่ดูจากลำดับชื่อโรคที่เขียนไว้ หากมีหลายภาวะให้พิจารณาตามเกณฑ์การเลือกโรคหลักที่หน่วยงานใช้</li>
            <li><strong>Comorbidity:</strong> โรคหรือภาวะที่มีอยู่ร่วมขณะรับไว้รักษา และมีผลต่อการประเมิน การติดตาม การรักษา หรือการดูแลครั้งนี้ตามหลักฐาน</li>
            <li><strong>Complication:</strong> ภาวะที่เกิดขึ้นระหว่างรักษาและมีผลต่อการดูแล ต้องแยกจากโรคที่มีอยู่ก่อนและไม่สรุปว่าการรักษาเป็นสาเหตุหากไม่มีหลักฐาน</li>
          </ul>
          <p className="mt-4 rounded-xl bg-slate-950/40 p-4 text-sm leading-6 text-slate-300"><strong>ตัวอย่าง:</strong> รับไว้รักษา pneumonia ไม่ระบุเชื้อ (J18.9) มีเบาหวานและความดันที่ประเมินและดูแลจริงในครั้งนี้ ให้พิจารณา pneumonia เป็นโรคหลัก และเบาหวาน/ความดันเป็นโรคร่วมถ้าตรงกับข้อสรุปสุดท้ายของแพทย์ ไม่เพิ่มรหัสจากประวัติเก่าอัตโนมัติ</p>
          <p className="mt-3 text-sm"><Link className="text-cyan-300 underline underline-offset-4" href="/examples/discharge-summary-thai#summary-example">ดูตัวอย่างสรุปชาร์จกับช่องวินิจฉัย</Link></p>
        </div>
      </section>
      <section id="abnormal-lab" aria-labelledby="abnormal-lab-heading" className="mx-auto max-w-5xl scroll-mt-24 px-4 pb-8">
        <div className="rounded-2xl border border-cyan-900/70 bg-slate-900/70 p-5 sm:p-6">
          <p className="text-xs font-medium tracking-wider text-cyan-300">CODING NOTE</p>
          <h2 id="abnormal-lab-heading" className="mt-2 text-xl font-semibold text-white">ผลแล็บผิดปกติ ลงเป็นโรคได้เลยไหม?</h2>
          <p className="mt-3 text-sm leading-6 text-slate-200"><strong>ไม่ควรลงชื่อโรคจากตัวเลขเพียงค่าเดียว</strong> ต้องทบทวนอาการ ประวัติ ผลตรวจอื่น และการวินิจฉัยของแพทย์ที่มีหลักฐานรองรับ ถ้ายังไม่ชัดเจน ให้บันทึกข้อค้นพบและขอทบทวนการวินิจฉัยก่อนเลือกใช้รหัสที่เหมาะสม</p>
          <p className="mt-4 rounded-xl bg-slate-950/40 p-4 text-sm leading-6 text-slate-300"><strong>ตัวอย่าง:</strong> ผล K 3.1 mmol/L เป็นข้อมูลสนับสนุน ไม่ได้หมายความว่าให้เติม E87.6 ทุกเคสโดยอัตโนมัติ หากแพทย์บันทึก hypokalemia มีการประเมินและรักษาตามหลักฐาน จึงพิจารณารหัสตามการวินิจฉัยและบทบาทของภาวะนั้น ถ้าไม่มีข้อสรุปให้สอบถามผู้ดูแล</p>
          <p className="mt-3 text-sm"><Link href="/examples/discharge-summary-thai#summary-example" className="text-cyan-300 underline underline-offset-4">ดูเคสตัวอย่างที่มี hypokalemia และการติดตามผล</Link></p>
          <p className="mt-3 text-sm leading-6 text-slate-300">อ้างอิง: <a className="text-cyan-300 underline underline-offset-4" href="https://mid.nmd.go.th/wp-content/uploads/2022/02/Guideline-2017.pdf">Standard Coding Guidelines 2017</a> และ <a className="text-cyan-300 underline underline-offset-4" href="https://icd.who.int/browse10/Content/statichtml/ICD10Volume2_en_2019.pdf">WHO ICD-10 Volume 2 (2019)</a> โปรดตรวจสอบคู่มือฉบับที่หน่วยงานกำหนด</p>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-4 pb-10">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="text-xl font-semibold text-white md:text-2xl">คำถามที่พบบ่อย</h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300">
            <div>
              <h3 className="font-semibold text-slate-100">DischargeX จัดกลุ่ม DRG ให้ไหม?</h3>
              <p className="mt-1">ไม่ใช่ DischargeX เป็นเครื่องมือช่วยทบทวนการสรุปและ coding เท่านั้น.</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-100">ควรเริ่มจากสรุปชาร์จหรือทบทวนรหัสก่อน?</h3>
              <p className="mt-1">
                แนะนำจัดโครงสรุปชาร์จให้ชัดก่อน แล้วค่อยทบทวน ICD-10 ทีละบรรทัดกับ chart — ดู{" "}
                <Link href="/summary-charge" className="text-cyan-300 underline hover:text-cyan-200">
                  คู่มือสรุปชาร์จ
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-8 text-sm">
          <Link href="/summary-charge" className="text-cyan-300 underline-offset-2 hover:underline">
            สรุปชาร์จคืออะไร
          </Link>
          <span className="text-slate-600">·</span>
          <Link href="/guidelines" className="text-cyan-300 underline-offset-2 hover:underline">
            แนวทางใช้งาน
          </Link>
          <span className="text-slate-600">·</span>
          <Link href="/" className="text-cyan-300 underline-offset-2 hover:underline">
            หน้าหลัก
          </Link>
        </div>
      </section>
    </main>
  );
}
