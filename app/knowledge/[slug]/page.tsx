import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicKnowledgeSlugs, getPublicKnowledgeTopic } from "@/lib/knowledge-seo";
import { SEPSIS_THAI_GUIDE } from "@/lib/sepsis-thai-guide";
import { SepsisThaiGuide } from "@/components/SepsisThaiGuide";
import { HEART_FAILURE_THAI_GUIDE } from "@/lib/heart-failure-thai-guide";
import { HeartFailureThaiGuide } from "@/components/HeartFailureThaiGuide";

const SITE_URL = "https://dischargex.net";
const PNEUMONIA_TITLE = "Pneumonia ICD-10: J18.9 ใช้เมื่อไร? พร้อมตัวอย่างสรุปชาร์จ";
const PNEUMONIA_DESCRIPTION = "แยก J18.9 ปอดอักเสบไม่ระบุเชื้อ จาก aspiration pneumonia J69.0 พร้อมตัวอย่างเคสสมมติ ข้อควรระวัง และแหล่ง WHO ICD-10";
const PNEUMONIA_REFERENCE_URL = "https://icd.who.int/browse10/2019/en/GetConcept?ConceptId=J18";

export function generateStaticParams() {
  return getPublicKnowledgeSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const topic = getPublicKnowledgeTopic(slug);
  if (!topic) return { title: "ไม่พบหัวข้อความรู้", robots: { index: false, follow: false } };
  const isPneumonia = topic.slug === "pneumonia";
  const isSepsis = topic.slug === "sepsis-septic-shock";
  const isHeartFailure = topic.slug === "acute-heart-failure";
  const title = isPneumonia ? PNEUMONIA_TITLE : isSepsis ? SEPSIS_THAI_GUIDE.title : isHeartFailure ? HEART_FAILURE_THAI_GUIDE.title : `${topic.name} | แนวทางทบทวนรหัสโรค`;
  const description = isPneumonia
    ? PNEUMONIA_DESCRIPTION
    : isSepsis ? SEPSIS_THAI_GUIDE.description : isHeartFailure ? HEART_FAILURE_THAI_GUIDE.description : `หัวข้ออ้างอิงสำหรับทบทวน ${topic.name} และรหัสที่เกี่ยวข้องจากแคตตาล็อกความรู้ DischargeX`;
  const url = `${SITE_URL}/knowledge/${topic.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "DischargeX", locale: "th_TH", type: "article" },
    twitter: { card: "summary", title, description },
    robots: { index: true, follow: true },
  };
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
      <h2 className="text-lg font-semibold text-slate-100">{title}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300">
        {items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
      </ul>
    </section>
  );
}

function PneumoniaQuickAnswer() {
  return (
    <section aria-labelledby="pneumonia-code-heading" className="rounded-2xl border border-cyan-900/70 bg-slate-900/70 p-5 sm:p-6">
      <h2 id="pneumonia-code-heading" className="text-xl font-semibold text-slate-100">J18.9 ใช้เมื่อไร?</h2>
      <p className="mt-3 text-sm leading-6 text-slate-200">
        <strong>J18.9 (Pneumonia, unspecified)</strong> ใช้เมื่อเวชระเบียนระบุเพียงปอดอักเสบ โดยไม่ระบุเชื้อหรือชนิดที่จำเพาะกว่า
        หากบันทึกว่าเป็น bronchopneumonia หรือ lobar pneumonia ให้ตรวจรหัสจำเพาะแทน ไม่เหมารวมเป็น J18.9
      </p>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        ทบทวนคำวินิจฉัยสุดท้ายและหลักฐานในเวชระเบียน และตรวจสอบกับแนวทางการลงรหัสของหน่วยงานก่อนใช้จริง
      </p>
      <a href={PNEUMONIA_REFERENCE_URL} className="mt-3 inline-block text-sm text-cyan-300 underline underline-offset-4">
        อ้างอิง: WHO ICD-10 กลุ่ม J18
      </a>
      <div className="mt-5 border-t border-slate-700/60 pt-4">
        <Link href="/app/guest?tutorial=1" className="inline-flex rounded-xl bg-cyan-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-cyan-500">
          ลองสรุปชาร์ตด้วยเคสตัวอย่าง
        </Link>
        <p className="mt-2 text-sm text-slate-400">ไม่ต้องสมัครและไม่ต้องใช้ข้อมูลผู้ป่วยจริง</p>
      </div>
    </section>
  );
}

function AspirationQuickAnswer() {
  return (
    <section id="aspiration-pneumonia-j690" aria-labelledby="aspiration-heading" className="scroll-mt-24 rounded-2xl border border-cyan-900/70 bg-slate-900/70 p-5 sm:p-6">
      <p className="text-xs font-medium uppercase tracking-wider text-cyan-300">Coding Note • J69.0</p>
      <h2 id="aspiration-heading" className="mt-2 text-xl font-semibold text-slate-100">สำลักอาหาร ต้องลงรหัส J69.0 ทุกครั้งหรือไม่?</h2>
      <p className="mt-3 text-sm leading-6 text-slate-200">
        <strong>ไม่ใช่ทุกครั้ง</strong> — J69.0 (Pneumonitis due to food and vomit) ครอบคลุม aspiration pneumonia ที่ไม่ได้ระบุสิ่งที่สำลัก และภาวะปอดอักเสบจากอาหาร นม อาเจียน หรือสารคัดหลั่งจากกระเพาะอาหาร เมื่อแพทย์สรุปการวินิจฉัยโดยมีหลักฐานสนับสนุน
      </p>
      <h3 className="mt-5 font-semibold text-cyan-200">หลักฐานทางคลินิกที่ควรทบทวน</h3>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-300">
        <li>อาการเข้ากับการติดเชื้อในระบบหายใจ เช่น ไอ หอบ ไข้ หรือมีภาวะพร่องออกซิเจน</li>
        <li>ประวัติสำลักหรือปัจจัยเสี่ยง เช่น กลืนลำบาก โรคทางระบบประสาท ระดับความรู้สึกตัวลดลง ร่วมกับการประเมินทางคลินิก</li>
        <li>ภาพรังสีสอดคล้องกับปอดอักเสบ โดยเฉพาะบริเวณ dependent lung segments; CXR อาจไม่พบรอยโรคได้ และอาจพิจารณา CT ตามข้อบ่งชี้</li>
        <li>ไม่ต้องมีผู้เห็นเหตุการณ์สำลักเสมอไป (silent aspiration) และไม่จำเป็นต้องเพาะเชื้อได้ แต่ปัจจัยเสี่ยงเพียงอย่างเดียวไม่ยืนยันโรค</li>
      </ul>
      <p className="mt-4 rounded-xl border border-slate-700 bg-slate-950/40 p-4 text-sm leading-6 text-slate-200">
        <strong>Aspiration pneumonia กับ aspiration pneumonitis ต่างกัน:</strong> แบบแรกเป็นการติดเชื้อ ส่วนแบบหลังอาจเกิดจากการบาดเจ็บทางเคมีหลังสำลักกรดในกระเพาะ ทั้งสองอาจเข้า J69.0 ตามสารที่สำลักและการวินิจฉัย แต่ไม่ควรใช้รหัสนี้เป็นข้อสรุปว่ามีการติดเชื้อหรือจำเป็นต้องให้ยาปฏิชีวนะทุกราย
      </p>
      <h3 className="mt-5 font-semibold text-cyan-200">ตัวอย่างการทบทวนสรุปชาร์จ (เคสสมมติ)</h3>
      <div className="mt-2 space-y-3 text-sm leading-6 text-slate-300">
        <p><strong className="text-slate-100">ใช้ J69.0:</strong> ผู้ป่วย stroke กลืนลำบาก มีไข้ หอบ และ infiltrate ที่ปอดส่วน dependent แพทย์สรุป aspiration pneumonia หลังประเมินหลักฐาน แม้ไม่มีผู้เห็นขณะสำลัก</p>
        <p><strong className="text-slate-100">ยังไม่ใช้ J69.0:</strong> ผู้ป่วยสำลักอาหาร ไอชั่วครู่ แต่ยังไม่พบหรือยังไม่ได้วินิจฉัยภาวะปอดอักเสบ ให้บันทึกภาวะที่ยืนยันได้และทบทวนโรคอื่นตามหลักฐาน</p>
        <p><strong className="text-slate-100">รหัสหลักหรือรหัสรอง:</strong> ถ้า aspiration pneumonia เป็นโรคที่รับไว้รักษาตามข้อสรุปสุดท้าย อาจเป็นการวินิจฉัยหลัก; หากเกิดแทรกภายหลังการรับไว้ ให้พิจารณาเป็นโรคแทรกตามหลักเกณฑ์หน่วยงาน ไม่ซ้ำ J18.9 สำหรับปอดอักเสบเดียวกัน</p>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-300">กรณีสำลักน้ำมันอาจเป็น J69.1 และสารอื่น เช่น เลือด อาจเป็น J69.8 ส่วนทารกแรกเกิดหรือภาวะเกี่ยวกับการดมยาสลบมีข้อยกเว้นเฉพาะ ควรทบทวน ICD-10/ICD-10-TM ที่หน่วยงานใช้</p>
      <ul className="mt-4 space-y-2 text-sm text-cyan-300">
        <li><a className="underline underline-offset-4" href="https://icd.who.int/browse10/2019/en/GetConcept?ConceptId=J69.0">WHO ICD-10 (2019): J69.0 และข้อยกเว้น</a></li>
        <li><a className="underline underline-offset-4" href="https://thorax.bmj.com/content/78/Suppl_1/s3">British Thoracic Society Clinical Statement on Aspiration Pneumonia (2023)</a></li>
        <li><a className="underline underline-offset-4" href="https://www.ccit.go.th/document_upload/GuideLine2011.pdf#page=175">ICD-10-TM Standard Coding Guidelines 2011: Pneumonia (หน้า 167)</a></li>
        <li><a className="underline underline-offset-4" href="https://mid.nmd.go.th/wp-content/uploads/2022/02/Guideline-2017.pdf">Standard Coding Guidelines 2017: ตัวอย่าง 8-1 (หน้า 29)</a></li>
      </ul>
      <p className="mt-3 text-xs text-slate-400">ทบทวน 27 ธันวาคม 2569 • เนื้อหาเพื่อการทบทวนเวชระเบียน ไม่ใช่เกณฑ์วินิจฉัยแทนแพทย์หรือการรับประกันผลการเบิกจ่าย</p>
    </section>
  );
}
export default async function KnowledgeTopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = getPublicKnowledgeTopic(slug);
  if (!topic) notFound();
  const isPneumonia = topic.slug === "pneumonia";
  const relatedTopics = topic.seeAlso.map(getPublicKnowledgeTopic).filter((item) => item !== null);
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "หน้าแรก", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "คลังความรู้", item: `${SITE_URL}/knowledge` },
      { "@type": "ListItem", position: 3, name: topic.name, item: `${SITE_URL}/knowledge/${topic.slug}` },
    ],
  };

  if (topic.slug === "sepsis-septic-shock") return <SepsisThaiGuide breadcrumbJsonLd={breadcrumbJsonLd} />;
  if (topic.slug === "acute-heart-failure") return <HeartFailureThaiGuide breadcrumbJsonLd={breadcrumbJsonLd} />;

  return (
    <main className="min-h-screen bg-[#081120] px-4 py-10 text-slate-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <article className="mx-auto max-w-4xl space-y-6">
        <nav aria-label="เส้นทางนำทาง" className="text-sm text-slate-400">
          <Link href="/" className="hover:text-cyan-300">หน้าแรก</Link>
          <span className="px-2">/</span>
          <Link href="/knowledge" className="hover:text-cyan-300">คลังความรู้</Link>
          <span className="px-2">/</span>
          <span aria-current="page" className="text-slate-200">{topic.name}</span>
        </nav>

        <header className="rounded-3xl border border-cyan-900/70 bg-slate-900/80 p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">คลังความรู้ DischargeX</p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{isPneumonia ? PNEUMONIA_TITLE : topic.name}</h1>
          {topic.aliases.length > 0 && <p className="mt-3 text-sm text-slate-400">คำค้นที่เกี่ยวข้อง: {topic.aliases.join(" · ")}</p>}
        </header>

        {isPneumonia && <><PneumoniaQuickAnswer /><AspirationQuickAnswer /></>}

        <ListSection title="คำวินิจฉัยและรหัสที่เกี่ยวข้อง" items={[...topic.diagnosisToWrite, ...topic.icd10.map((code) => `ICD-10: ${code}`)]} />
        <ListSection title="ประเด็นจากแคตตาล็อกที่ควรทบทวน" items={topic.thinkWhen} />
        <ListSection title="เอกสารอ้างอิงในแคตตาล็อก" items={topic.references.map((reference) => `${reference.id} — ${reference.title}${reference.year ? ` (${reference.year})` : ""}`)} />

        {relatedTopics.length > 0 && (
          <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <h2 className="text-lg font-semibold">หัวข้อที่เกี่ยวข้อง</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {relatedTopics.map((related) => (
                <li key={related.slug}><Link className="inline-flex rounded-full border border-slate-700 px-3 py-1.5 text-sm text-cyan-200 hover:border-cyan-500" href={`/knowledge/${related.slug}`}>{related.name}</Link></li>
              ))}
            </ul>
          </section>
        )}

        <p className="rounded-xl border border-amber-700/50 bg-amber-950/20 p-4 text-sm leading-6 text-amber-100">
          เนื้อหานี้มาจากแคตตาล็อกอ้างอิงของ DischargeX ใช้เพื่อช่วยทบทวนเท่านั้น โปรดตรวจสอบกับเวชระเบียนต้นฉบับและแนวทางฉบับเต็มก่อนใช้งานจริง
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href={isPneumonia ? "/app/guest?tutorial=1" : "/summary-charge"} className="rounded-xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white hover:bg-cyan-500">{isPneumonia ? "ลองเดโมด้วยเคสสมมติ" : "ลองใช้งาน"}</Link>
          <Link href={isPneumonia ? "/login" : "/pricing"} className="rounded-xl border border-slate-600 px-5 py-3 text-sm font-semibold hover:border-cyan-500">{isPneumonia ? "สมัครทดลองใช้ 5 เคส / 14 วัน (สูงสุด 2 เคส/วัน)" : "ดูแพ็กเกจ"}</Link>
        </div>
      </article>
    </main>
  );
}
