import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import DyspneaPage, { metadata } from "@/app/knowledge/dyspnea/page";
import sitemap from "@/app/sitemap";

describe("Dyspnea search pilot", () => {
  it("declares a unique, indexable canonical with the search answer", () => {
    expect(metadata.title).toMatch(/Dyspnea ICD-10.*R06\.0/);
    expect(metadata.robots).toEqual({ index: true, follow: true });
    expect(metadata.alternates?.canonical).toBe("https://dischargex.net/knowledge/dyspnea");
    expect(sitemap().filter((entry) => entry.url === metadata.alternates?.canonical)).toHaveLength(1);
  });

  it("serves a readable answer, primary source, and guest demo without auth", () => {
    const html = renderToStaticMarkup(createElement(DyspneaPage));
    expect(html).toContain("R06.0 คือ Dyspnoea");
    expect(html).toContain("เป็นรหัสอาการ");
    expect(html).toContain("ConceptId=R06.0");
    expect(html).toContain('href="/app/guest?tutorial=1"');
    expect(html).toContain("ไม่ต้องสมัคร");
    expect(html).toContain('href="/knowledge/pneumonia"');
  });
});
