import { describe, expect, it, vi } from "vitest";
import OpenAI from "openai";
import { callModelJSON } from "../lib/summary-model";

function fakeOpenAI(responses: Array<unknown> | Error) {
  const create = vi.fn();
  if (responses instanceof Error) create.mockRejectedValue(responses);
  else for (const response of responses) create.mockResolvedValueOnce(response);
  return { responses: { create } } as unknown as OpenAI;
}

const usage = { input_tokens: 10, output_tokens: 5, total_tokens: 15 };

describe("summary model JSON boundary", () => {
  it("requests Responses Structured Outputs json_schema and accepts an object", async () => {
    const openai = fakeOpenAI([{ output_text: '{"ok":true}', usage }]);
    const result = await callModelJSON<{ ok: boolean }>(openai, "gpt-test", "system", "user");
    expect(result.data).toEqual({ ok: true });
    expect((openai.responses.create as ReturnType<typeof vi.fn>).mock.calls[0][0].text.format).toMatchObject({ type: "json_schema", name: "summary_output", schema: { type: "object" } });
    expect((openai.responses.create as ReturnType<typeof vi.fn>).mock.calls[0][0].store).toBe(false);
  });

  it("regenerates empty output once from the complete original input", async () => {
    const openai = fakeOpenAI([{ output_text: "", usage }, { output_text: '{"ok":true}', usage }]);
    const result = await callModelJSON<{ ok: boolean }>(openai, "gpt-test", "ORIGINAL SYSTEM", "COMPLETE ORIGINAL USER EVIDENCE");
    const retryParams = (openai.responses.create as ReturnType<typeof vi.fn>).mock.calls[1][0];
    expect(result.data).toEqual({ ok: true });
    expect(retryParams.input).toEqual([
      { role: "system", content: "ORIGINAL SYSTEM" },
      { role: "user", content: expect.stringContaining("COMPLETE ORIGINAL USER EVIDENCE") },
    ]);
    expect(retryParams.input[1].content).toContain("Regenerate the complete response");
    expect(openai.responses.create).toHaveBeenCalledTimes(2);
  });

  it.each(["[]", "PARTIAL_OUTPUT_SENTINEL", "{ malformed"])("regenerates invalid first output %s without forwarding it", async (firstOutput) => {
    const openai = fakeOpenAI([{ output_text: firstOutput, usage }, { output_text: '{"ok":true}', usage }]);
    const beforeCall = vi.fn().mockResolvedValue(undefined);
    const result = await callModelJSON<{ ok: boolean }>(openai, "gpt-test", "complete system", "complete original evidence", { beforeCall });
    const retryParams = (openai.responses.create as ReturnType<typeof vi.fn>).mock.calls[1][0];
    const retryPayload = JSON.stringify(retryParams.input);
    expect(result.data).toEqual({ ok: true });
    expect(retryPayload).toContain("complete system");
    expect(retryPayload).toContain("complete original evidence");
    expect(retryPayload).not.toContain(firstOutput);
    expect(beforeCall.mock.calls[1][0].purpose).toBe("json_repair");
    expect(beforeCall.mock.calls[1][0].input).toContain("complete original evidence");
    expect(openai.responses.create).toHaveBeenCalledTimes(2);
  });

  it("returns safe diagnostics after one failed regeneration without raw output", async () => {
    const rawOutput = "RAW_OUTPUT_SENTINEL clinical text";
    const openai = fakeOpenAI([
      { output_text: rawOutput, usage, _request_id: "req-initial" },
      { output_text: `still invalid ${rawOutput}`, usage, _request_id: "req-retry" },
    ]);
    let failure: unknown;
    try {
      await callModelJSON(openai, "gpt-test", "system", "original evidence");
    } catch (error) {
      failure = error;
    }
    expect(failure).toMatchObject({
      code: "MODEL_REPAIR_INVALID_JSON",
      diagnostics: { requestId: "req-retry", phase: "json_repair", parseReason: "invalid_json" },
    });
    expect(JSON.stringify(failure)).not.toContain(rawOutput);
    expect(openai.responses.create).toHaveBeenCalledTimes(2);
  });

  it("maps provider timeouts without exposing provider text", async () => {
    const timeout = Object.assign(new Error("request timed out"), { code: "ETIMEDOUT" });
    const openai = fakeOpenAI(timeout);
    await expect(callModelJSON(openai, "gpt-test", "system", "user")).rejects.toMatchObject({ code: "PROVIDER_TIMEOUT" });
  });

  it("uses guarded json_object compatibility only when json_schema is rejected", async () => {
    const unsupported = Object.assign(new Error("json_schema is not supported"), { status: 400 });
    const create = vi.fn().mockRejectedValueOnce(unsupported).mockResolvedValueOnce({ output_text: '{"ok":true}', usage });
    const openai = { responses: { create } } as unknown as OpenAI;
    const beforeCall = vi.fn().mockResolvedValue(undefined);
    await callModelJSON(openai, "gpt-test", "system", "user", { beforeCall });
    expect(beforeCall).toHaveBeenCalledTimes(2);
    expect(create.mock.calls[1][0].text.format.type).toBe("json_object");
    expect(create).toHaveBeenCalledTimes(2);
  });

  it("does not attempt regeneration after an invalid compatibility response", async () => {
    const unsupported = Object.assign(new Error("json_schema is not supported"), { status: 400 });
    const create = vi.fn()
      .mockRejectedValueOnce(unsupported)
      .mockResolvedValueOnce({ output_text: "PARTIAL_OUTPUT_SENTINEL", usage });
    const openai = { responses: { create } } as unknown as OpenAI;
    await expect(callModelJSON(openai, "gpt-test", "system", "complete evidence"))
      .rejects.toMatchObject({ code: "MODEL_INVALID_JSON", diagnostics: { phase: "compatibility_fallback" } });
    expect(create).toHaveBeenCalledTimes(2);
  });

  it("raises the retry budget for an incomplete initial response and preserves usage callbacks", async () => {
    const openai = fakeOpenAI([
      { output_text: '{"partial":', status: "incomplete", incomplete_details: { reason: "max_output_tokens" }, usage },
      { output_text: '{"ok":true}', usage },
    ]);
    const beforeCall = vi.fn().mockResolvedValue(undefined);
    const onCompletedCall = vi.fn().mockResolvedValue(undefined);
    const result = await callModelJSON<{ ok: boolean }>(openai, "gpt-test", "system", "evidence", {
      max_output_tokens: 4000,
      retry_max_output_tokens: 12000,
      beforeCall,
      onCompletedCall,
    });
    expect(result.data).toEqual({ ok: true });
    expect((openai.responses.create as ReturnType<typeof vi.fn>).mock.calls[0][0].max_output_tokens).toBe(4000);
    expect((openai.responses.create as ReturnType<typeof vi.fn>).mock.calls[1][0].max_output_tokens).toBe(12000);
    expect(beforeCall.mock.calls.map((call) => call[0].maxOutputTokens)).toEqual([4000, 12000]);
    expect(onCompletedCall).toHaveBeenCalledTimes(2);
  });

  it("classifies a capped retry response distinctly with safe diagnostics", async () => {
    const openai = fakeOpenAI([
      { output_text: "invalid", usage },
      { output_text: '{"partial":', status: "incomplete", incomplete_details: { reason: "max_output_tokens" }, usage, _request_id: "req-retry" },
    ]);
    await expect(callModelJSON(openai, "gpt-test", "system", "evidence", {
      max_output_tokens: 4000,
      retry_max_output_tokens: 12000,
    })).rejects.toMatchObject({
      code: "MODEL_OUTPUT_INCOMPLETE",
      diagnostics: { incompleteReason: "max_output_tokens", phase: "json_repair", requestId: "req-retry" },
    });
    expect(openai.responses.create).toHaveBeenCalledTimes(2);
  });

  it("classifies a capped response distinctly when no higher retry budget is available", async () => {
    const openai = fakeOpenAI([{ output_text: '{"partial":', status: "incomplete", incomplete_details: { reason: "max_output_tokens" }, usage }]);
    await expect(callModelJSON(openai, "gpt-test", "system", "evidence", {
      max_output_tokens: 12000,
      retry_max_output_tokens: 12000,
    })).rejects.toMatchObject({
      code: "MODEL_OUTPUT_INCOMPLETE",
      diagnostics: { incompleteReason: "max_output_tokens", phase: "initial" },
    });
    expect(openai.responses.create).toHaveBeenCalledTimes(1);
  });

  it("does not accept syntactically valid JSON from an incomplete response", async () => {
    const openai = fakeOpenAI([{ output_text: '{"ok":true}', status: "incomplete", incomplete_details: { reason: "max_output_tokens" }, usage }]);
    await expect(callModelJSON(openai, "gpt-test", "system", "evidence", {
      max_output_tokens: 4000,
      retry_max_output_tokens: 4000,
    })).rejects.toMatchObject({ code: "MODEL_OUTPUT_INCOMPLETE" });
  });

  it("does not consume a retry when the higher-budget guard rejects it", async () => {
    const openai = fakeOpenAI([{ output_text: "invalid", usage }]);
    const beforeCall = vi.fn()
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new Error("guard"));
    await expect(callModelJSON(openai, "gpt-test", "system", "evidence", {
      max_output_tokens: 4000,
      retry_max_output_tokens: 12000,
      beforeCall,
    })).rejects.toThrow("guard");
    expect(openai.responses.create).toHaveBeenCalledTimes(1);
    expect(beforeCall).toHaveBeenCalledTimes(2);
  });

});
