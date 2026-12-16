import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ExamplePage, { metadata } from "@/app/examples/discharge-summary-thai/page";
import sitemap from "@/app/sitemap";

const rendered = () => renderToStaticMarkup(createElement(ExamplePage));

describe("Thai discharge summary search example", () => {
  it("declares a single indexable, unique route in the sitemap", () => {
    const url = "https://dischargex.net/examples/discharge-summary-thai";
    expect(metadata.alternates?.canonical).toBe(url);
    expect(metadata.robots).toEqual({ index: true, follow: true });
    expect(sitemap().filter((route) => route.url === url)).toHaveLength(1);
  });
  it("mirrors all production workspace output fields in their exact order", () => {
    const workspace = readFileSync(new URL("../app/app/page.tsx", import.meta.url), "utf8");
    const source = workspace.split("const DEFAULT_BLOCKS: Block[] = [")[1]?.split("];")[0] ?? "";
    const fields = [...source.matchAll(/key: "([^"]+)", title: "([^"]+)", order: (\d+)/g)];
    expect(fields).toHaveLength(14);
    const html = rendered();
    expect([...html.matchAll(/data-output-field="([^"]+)"/g)].map((match) => match[1]))
      .toEqual(fields.map((field) => field[1]));
    for (const [,key,title] of fields) {
      expect(new RegExp('data-output-field="' + key + '"[^>]*>.*?<dt>.*?' + title.replace(/[.*+?^${}()|[\]\\]/g,"\\$&") + '</span>').test(html)).toBe(true);
    }
  });
  it("separates ICD-10 from procedure codes and keeps unsupported fields empty", () => {
    const html = rendered();
    const field = (key: string) => html.split('data-output-field="' + key + '"')[1]?.split("</div>")[0] ?? "";
    expect(field("principal_dx")).toContain(">J18.9</code>");
    expect(field("principal_dx")).toContain(">Community-acquired pneumonia of unspecified organism</dd>");
    expect(field("final_diag")).toContain("Community-acquired pneumonia of unspecified organism, Essential hypertension, Hypokalemia");
    expect(field("comorbidity")).toContain(">I10</code>");
    expect(field("complication")).toContain(">E87.6</code>");
    for (const key of ["other_diag","external_cause"]) {
      expect(field(key)).toContain("ไม่มีรายการในเคสนี้");
      expect(field(key)).not.toContain("<code");
    }
    expect(field("icd9")).toContain(">99.21</code>");
  });
  it("uses a fictional order-sheet example and links to the existing guest demo without auth", () => {
    const html = rendered();
    expect(html).toContain("เคสสมมติ");
    expect(html).toContain("บันทึกต้นทางจาก Order Sheet สมมติ");
    expect(html).toContain("16/02/2569");
    expect(html).toContain("19/02/2569");
    expect(html).toContain('href="#summary-example"');
    expect(html).toContain('id="summary-example"');
    expect(html).toContain('href="/app/guest?tutorial=1"');
    expect(html).not.toContain("<form");
  });
});
