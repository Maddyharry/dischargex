import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import KnowledgeTopicPage, { generateMetadata } from "@/app/knowledge/[slug]/page";
import { SEPSIS_THAI_GUIDE as guide } from "@/lib/sepsis-thai-guide";

describe("approved compact Sepsis public page", () => {
  it("matches the approved canonical metadata and server-renders each code, evidence, criteria and citation", async () => {
    const params = Promise.resolve({ slug: "sepsis-septic-shock" });
    const metadata = await generateMetadata({ params });
    expect(metadata.title).toBe(guide.title);
    expect(metadata.description).toBe(guide.description);
    expect(metadata.alternates?.canonical).toBe("https://dischargex.net/knowledge/sepsis-septic-shock");
    const markup = renderToStaticMarkup(await KnowledgeTopicPage({ params }));
    expect(markup).toContain(guide.title);
    expect(markup).toContain(guide.notice);
    for (const row of guide.rows) {
      expect(markup).toContain(row.code);
      expect(markup).toContain(row.evidence);
      expect(markup).toContain(row.coding);
    }
    for (const source of guide.sources) expect(markup).toContain(source.href);
    for (const cta of guide.cta) expect(markup).toContain(cta.href);
    expect(markup.match(/<details>/g)).toHaveLength(2);
    expect(markup).not.toContain("5–7 วัน");
    expect(markup).not.toContain("ฉบับร่างส่วนตัว");
  });
  it("leaves existing Pneumonia and unapproved conditions on the same metadata and page layouts", async () => {
    for (const slug of ["pneumonia", "acute-heart-failure", "aki-acute-renal-failure"]) {
      const params = Promise.resolve({ slug });
      const metadata = await generateMetadata({ params });
      expect(metadata.title).not.toBe(guide.title);
      expect(metadata.alternates?.canonical).toBe("https://dischargex.net/knowledge/" + slug);
      const markup = renderToStaticMarkup(await KnowledgeTopicPage({ params }));
      expect(markup).not.toContain(guide.title);
      expect(markup).not.toContain(guide.notice);
    }
    expect((await generateMetadata({ params: Promise.resolve({ slug: "pneumonia" }) })).title).toBe("Pneumonia ICD-10: J18.9 ใช้เมื่อไร? พร้อมตัวอย่างสรุปชาร์จ");
  });
});
