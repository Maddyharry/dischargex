import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ExamplePage, { metadata } from "@/app/examples/discharge-summary-thai/page";
import sitemap from "@/app/sitemap";

describe("Thai discharge summary search example", () => {
  it("declares a single indexable, unique route in the sitemap", () => {
    const url = "https://dischargex.net/examples/discharge-summary-thai";
    expect(metadata.alternates?.canonical).toBe(url);
    expect(metadata.robots).toEqual({ index: true, follow: true });
    expect(sitemap().filter((route) => route.url === url)).toHaveLength(1);
  });
  it("renders source vs summary without a session, explicitly fictional, linking to the existing guest demo", () => {
    const html = renderToStaticMarkup(createElement(ExamplePage));
    expect(html).toContain("ตัวอย่างสรุปจำหน่ายภาษาไทย");
    expect(html).toContain("เคสสมมติ");
    expect(html).toContain("บันทึกต้นทาง");
    expect(html).toContain("ผลเพาะเชื้อเสมหะ");
    expect(html).toContain('href="#summary-example"');
    expect(html).toContain('id="summary-example"');
    expect(html).toContain('href="/app/guest?tutorial=1"');
    expect(html).not.toContain("<form");
  });
});
