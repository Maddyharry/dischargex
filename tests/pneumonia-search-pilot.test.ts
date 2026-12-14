import { describe, expect, it } from "vitest";
import { generateMetadata } from "@/app/knowledge/[slug]/page";
import { getPublicKnowledgeSlugs } from "@/lib/knowledge-seo";

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("Pneumonia search pilot", () => {
  it("targets the clinical search query without moving the canonical URL", async () => {
    const result = await generateMetadata(params("pneumonia"));
    expect(result.title).toMatch(/Pneumonia ICD-10.*J18\.9/);
    expect(result.description).toContain("J18.9");
    expect(result.openGraph).toMatchObject({ title: result.title, description: result.description });
    expect(result.alternates?.canonical).toBe("https://dischargex.net/knowledge/pneumonia");
    expect(result.robots).toEqual({ index: true, follow: true });
  });

  it("does not change titles for other catalog pages or index unknown topics", async () => {
    for (const slug of getPublicKnowledgeSlugs().filter((item) => item !== "pneumonia")) {
      const result = await generateMetadata(params(slug));
      expect(result.title).not.toMatch(/Pneumonia ICD-10/);
      expect(result.alternates?.canonical).toBe("https://dischargex.net/knowledge/" + slug);
    }
    expect((await generateMetadata(params("invalid-pilot-topic"))).robots).toMatchObject({ index: false });
  });
});
