import React from "react";
import {describe,it,expect,vi} from "vitest";
import {renderToStaticMarkup} from "react-dom/server";
import {CULTURE_OPTIONS,CultureReviewQuestion} from "../app/components/CultureReviewQuestion";

describe("culture preflight UI",()=>{
 it("renders an explicit pending/unknown continue path and edit/cancel without requiring result",()=>{
  const html=renderToStaticMarkup(<CultureReviewQuestion disabled={false} onAnswer={vi.fn()} onCancel={vi.fn()}/>);
  expect(html).toContain('role="dialog"');
  expect(html).toContain("ไม่ทราบ / สรุปต่อ");
  expect(html).toContain("ผลยังไม่ออก");
  expect(html).toContain("กลับไปแก้ข้อมูล");
  expect(html).toContain("ไม่ต้องชะลอการรักษา");
  expect(CULTURE_OPTIONS.map(x=>x[0])).toEqual(["negative","positive","pending","unavailable"]);
 });
 it("disables results while busy or quota blocked",()=>{
  const html=renderToStaticMarkup(<CultureReviewQuestion disabled onAnswer={vi.fn()} onCancel={vi.fn()}/>);
  expect((html.match(/disabled=""/g)||[]).length).toBe(4);
 });
});
