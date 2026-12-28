import Link from "next/link";
import { HEART_FAILURE_THAI_GUIDE as guide } from "@/lib/heart-failure-thai-guide";

export function HeartFailureThaiGuide({ breadcrumbJsonLd }: { breadcrumbJsonLd: object }) {
  return (
    <main className="min-h-screen bg-[#081120] px-3 py-4 text-slate-200 sm:px-4 sm:py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <article className="mx-auto max-w-[920px] space-y-3">
        <nav aria-label="เส้นทางนำทาง" className="text-[13px] text-slate-400">
          <Link href="/" className="text-cyan-300 hover:underline">หน้าแรก</Link> /{" "}
          <Link href="/knowledge" className="text-cyan-300 hover:underline">คลังความรู้</Link> /{" "}
          <span aria-current="page">Heart failure</span>
        </nav>
        <header className="space-y-2 pb-2">
          <p className="text-sm font-bold text-cyan-300">DischargeX · ICD-10-TM</p>
          <h1 className="text-2xl font-bold leading-tight text-slate-50 sm:text-4xl">{guide.title}</h1>
          <p className="text-sm text-slate-400">{guide.subtitle}</p>
        </header>
        <p className="rounded-md border-l-[3px] border-amber-500 bg-amber-950/30 px-3 py-2 text-xs leading-5 text-amber-200 sm:text-[13px]">{guide.notice}</p>
        <section aria-labelledby="heart-failure-code-heading">
          <h2 id="heart-failure-code-heading" className="mb-2 text-lg font-semibold">เลือก ICD-10-TM</h2>
          <div className="overflow-hidden rounded-2xl border border-slate-700 bg-[#111c2e]" role="table" aria-label="ตารางรหัสและเกณฑ์">
            <div role="row" className="hidden gap-3 bg-[#152339] px-3.5 py-3 text-[13px] text-slate-400 sm:grid sm:grid-cols-[138px_minmax(0,1.05fr)_minmax(0,0.95fr)]">
              <span role="columnheader">รหัส / ภาวะ</span><span role="columnheader">หลักฐานที่ควรพบ</span><span role="columnheader">แนวทางลงรหัส</span>
            </div>
            {guide.rows.map((row) => (
              <div role="row" key={row.code} className="grid grid-cols-1 items-start gap-2 border-t border-slate-700 p-3 first:border-t-0 sm:grid-cols-[138px_minmax(0,1.05fr)_minmax(0,0.95fr)] sm:gap-3 sm:px-3.5 sm:py-3">
                <div role="rowheader" className="flex flex-wrap items-center gap-2 sm:block">
                  <span className="inline-block rounded-md border border-cyan-700 bg-cyan-900 px-2 py-1 font-mono text-lg font-bold leading-tight text-cyan-100">{row.code}</span>
                  <h3 className="text-[14px] font-semibold leading-5 text-slate-100 sm:mt-1">{row.name}</h3>
                </div>
                <div role="cell">
                  <span className="block text-xs font-semibold text-slate-400 sm:hidden">หลักฐานที่ควรพบ</span>
                  <p className="break-words text-sm leading-relaxed">{row.evidence}</p>
                </div>
                <div role="cell">
                  <span className="block text-xs font-semibold text-slate-400 sm:hidden">แนวทางลงรหัส</span>
                  <p className="break-words text-sm leading-relaxed">{row.coding}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="space-y-3 rounded-2xl border border-slate-700 bg-[#111c2e] p-3 sm:p-3.5">
          <h2 className="text-lg font-semibold">{guide.evidenceTitle}</h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {guide.evidence.map(([label, value]) => (
              <div key={label} className="min-w-0 rounded-lg border border-slate-700 bg-[#0d1728] p-2">
                <p className="text-xs font-semibold text-cyan-200">{label}</p>
                <p className="break-words text-sm font-medium">{value}</p>
              </div>
            ))}
          </div>
          <p className="text-[13px] leading-6 text-slate-300">{guide.clinical}</p>
          <p className="rounded-lg border border-amber-700/50 bg-amber-950/20 px-3 py-2 text-[13px] leading-6 text-amber-200">{guide.caution}</p>
        </section>
        <section className="rounded-2xl border border-slate-700 bg-[#111c2e] p-3 sm:p-3.5">
          <h2 className="mb-2 text-lg font-semibold">ตรวจ 3 จุดก่อนส่ง Audit 2569</h2>
          <ul className="space-y-1.5 text-sm">
            {guide.checklist.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-cyan-300">✓</span><span>{item}</span></li>)}
          </ul>
        </section>
        <section className="rounded-2xl border border-slate-700 bg-[#111c2e] p-3 sm:p-3.5">
          <details>
            <summary className="cursor-pointer text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400">ตัวอย่างสมมติ 2 เคส</summary>
            {guide.examples.map(([label, value]) => <p key={label} className="mt-2 text-sm leading-6"><strong className="text-cyan-200">{label}</strong> · {value}</p>)}
          </details>
        </section>
        <section className="rounded-2xl border border-slate-700 bg-[#111c2e] p-3 sm:p-3.5">
          <details>
            <summary className="cursor-pointer text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400">แหล่งอ้างอิง (6 รายการ)</summary>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-[13px] leading-6">
              {guide.sources.map((source) => <li key={source.href}><a href={source.href} className="break-words text-cyan-300 underline underline-offset-4">{source.label}</a></li>)}
            </ul>
          </details>
        </section>
        <div className="flex flex-wrap gap-2">
          {guide.cta.map((cta, index) => (
            <Link key={cta.href} href={cta.href} className={`w-full rounded-xl border px-4 py-2.5 text-center text-sm font-semibold sm:w-auto ${index === 0 ? "border-cyan-600 bg-cyan-600 text-white hover:bg-cyan-500" : "border-slate-600 text-slate-200 hover:border-cyan-500"}`}>{cta.label}</Link>
          ))}
        </div>
        <p className="text-xs text-slate-400">{guide.disclaimer}</p>
      </article>
    </main>
  );
}

