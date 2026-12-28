import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import KnowledgeTopicPage, { generateMetadata } from "@/app/knowledge/[slug]/page";
import { HEART_FAILURE_THAI_GUIDE as guide } from "@/lib/heart-failure-thai-guide";

describe("approved compact Heart failure public page", () => {
  it("renders the approved canonical metadata and all content", async () => {
    const params = Promise.resolve({ slug: "acute-heart-failure" });
    const metadata = await generateMetadata({ params });
    expect(metadata.title).toBe(guide.title);
    expect(metadata.description).toBe(guide.description);
    expect(metadata.alternates?.canonical).toBe("https://dischargex.net/knowledge/acute-heart-failure");
    const markup = renderToStaticMarkup(await KnowledgeTopicPage({ params }));
    for (const value of [guide.title, guide.notice, guide.clinical, guide.caution, guide.disclaimer, ...guide.checklist]) expect(markup).toContain(value);
    for (const row of guide.rows) for (const value of Object.values(row)) expect(markup).toContain(value);
    for (const [label, value] of guide.evidence) { expect(markup).toContain(label); expect(markup).toContain(value); }
    for (const source of guide.sources) expect(markup).toContain(source.href);
    for (const cta of guide.cta) expect(markup).toContain(cta.href);
    expect(markup.match(/<details>/g)).toHaveLength(2);
  });
  it("does not replace other condition routes", async () => {
    for (const slug of ["sepsis-septic-shock", "pneumonia", "aki-acute-renal-failure", "acute-respiratory-failure"]) {
      const params = Promise.resolve({ slug });
      expect((await generateMetadata({ params })).title).not.toBe(guide.title);
      expect(renderToStaticMarkup(await KnowledgeTopicPage({ params }))).not.toContain(guide.caution);
    }
  });
});
