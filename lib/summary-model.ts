import type OpenAI from "openai";
import type { ResponseCreateParamsNonStreaming } from "openai/resources/responses/responses";
import { deidentify } from "@/lib/deidentify";
import { readUsageSummary, type TokenUsageSummary } from "@/lib/token-billing";

function extractJsonObject<T>(text: string): T | null {
  const cleaned = text.replace(/```json|```/g, "").trim();
  if (!cleaned.startsWith("{") || !cleaned.endsWith("}")) return null;

  try {
    return JSON.parse(cleaned) as T;
  } catch {
    return null;
  }
}

function parseReason(text: string): "empty" | "non_object_json" | "invalid_json" {
  const cleaned = text.replace(/```json|```/g, "").trim();
  if (!cleaned) return "empty";

  try {
    const value: unknown = JSON.parse(cleaned);
    return value === null || typeof value !== "object" || Array.isArray(value)
      ? "non_object_json"
      : "invalid_json";
  } catch {
    return "invalid_json";
  }
}

export type SummaryFailureDiagnostics = {
  model: string;
  providerStatus: number | string | null;
  incompleteReason: string | null;
  requestId: string | null;
  outputCharacters: number;
  phase: "initial" | "compatibility_fallback" | "json_repair";
  parseReason: "empty" | "non_object_json" | "invalid_json" | "provider_error";
};

export type SummaryModelErrorCode =
  | "MODEL_EMPTY_OUTPUT"
  | "MODEL_INVALID_JSON"
  | "MODEL_REPAIR_INVALID_JSON"
  | "MODEL_OUTPUT_INCOMPLETE"
  | "PROVIDER_CONTEXT_LIMIT"
  | "PROVIDER_TIMEOUT"
  | "PROVIDER_REQUEST_FAILED";

export class SummaryModelError extends Error {
  readonly code: SummaryModelErrorCode;
  readonly diagnostics: SummaryFailureDiagnostics | null;

  constructor(code: SummaryModelErrorCode, diagnostics: SummaryFailureDiagnostics | null = null) {
    super(code);
    this.name = "SummaryModelError";
    this.code = code;
    this.diagnostics = diagnostics;
  }
}

function safeRequestId(value: unknown): string | null {
  return typeof value === "string" && /^[A-Za-z0-9_-]{1,100}$/.test(value) ? value : null;
}

function responseDiagnostics(
  model: string,
  response: unknown,
  output: string,
  phase: SummaryFailureDiagnostics["phase"],
  reason: SummaryFailureDiagnostics["parseReason"],
): SummaryFailureDiagnostics {
  const value = response as {
    status?: unknown;
    incomplete_details?: { reason?: unknown } | null;
    _request_id?: unknown;
  };
  const status = typeof value?.status === "number" && Number.isInteger(value.status)
    ? value.status
    : typeof value?.status === "string" && /^[a-z0-9_-]{1,40}$/i.test(value.status)
      ? value.status
      : null;
  const incomplete = value?.incomplete_details?.reason;

  return {
    model,
    providerStatus: status,
    incompleteReason: typeof incomplete === "string" && /^[a-z0-9_-]{1,80}$/i.test(incomplete)
      ? incomplete
      : null,
    requestId: safeRequestId(value?._request_id),
    outputCharacters: output.length,
    phase,
    parseReason: reason,
  };
}

function providerErrorDiagnostics(
  model: string,
  error: unknown,
  phase: SummaryFailureDiagnostics["phase"],
): SummaryFailureDiagnostics {
  const value = error as {
    status?: unknown;
    _request_id?: unknown;
    request_id?: unknown;
    code?: unknown;
  };
  const status = typeof value?.status === "number" && Number.isInteger(value.status)
    ? value.status
    : null;
  const code = typeof value?.code === "string" && /^[a-z0-9_-]{1,80}$/i.test(value.code)
    ? value.code
    : null;

  return {
    model,
    providerStatus: status,
    incompleteReason: code,
    requestId: safeRequestId(value?._request_id ?? value?.request_id),
    outputCharacters: 0,
    phase,
    parseReason: "provider_error",
  };
}

function isTimeoutError(error: unknown): boolean {
  const value = error as { name?: unknown; code?: unknown; message?: unknown } | null;
  const text = `${String(value?.name || "")} ${String(value?.code || "")} ${String(value?.message || "")}`.toLowerCase();
  return text.includes("timeout") || text.includes("timed out") || text.includes("etimedout");
}

function isContextLimitError(error: unknown): boolean {
  const value = error as { code?: unknown; message?: unknown } | null;
  const text = `${String(value?.code || "")} ${String(value?.message || "")}`.toLowerCase();
  return text.includes("context_length") || text.includes("maximum context") || text.includes("context window");
}

function isSchemaUnsupported(error: unknown): boolean {
  const value = error as { message?: unknown; status?: unknown } | null;
  const text = String(value?.message || "").toLowerCase();
  return value?.status === 400 && (text.includes("json_schema") || text.includes("structured output"));
}

function hasCompleteUsage(response: unknown): boolean {
  if (!response || typeof response !== "object" || !("usage" in response)) return false;
  const usage = (response as { usage?: unknown }).usage;
  if (!usage || typeof usage !== "object") return false;

  const value = usage as { input_tokens?: unknown; output_tokens?: unknown };
  return typeof value.input_tokens === "number" && Number.isSafeInteger(value.input_tokens) && value.input_tokens >= 0 &&
    typeof value.output_tokens === "number" && Number.isSafeInteger(value.output_tokens) && value.output_tokens >= 0;
}

export type SummaryModelCallOptions = {
  max_output_tokens?: number;
  /** Optional larger cap for the single regeneration attempt. */
  retry_max_output_tokens?: number;
  beforeCall?: (params: {
    input: string;
    maxOutputTokens: number;
    purpose: "initial" | "json_repair";
  }) => Promise<void | number>;
  onCompletedCall?: (
    usage: TokenUsageSummary,
    purpose: "initial" | "json_repair",
    usageAvailable: boolean,
  ) => Promise<void>;
};

/** Final serialized privacy boundary for summary model calls, including JSON regeneration. */
export async function callModelJSON<T>(
  openai: OpenAI,
  model: string,
  system: string,
  user: string,
  options?: SummaryModelCallOptions,
) {
  const usageTotal: TokenUsageSummary = { inputTokens: 0, outputTokens: 0, totalTokens: 0 };
  const addUsage = (next: TokenUsageSummary) => {
    usageTotal.inputTokens += next.inputTokens;
    usageTotal.outputTokens += next.outputTokens;
    usageTotal.totalTokens += next.totalTokens;
  };
  const safeSystem = deidentify(system);
  const safeUser = deidentify(user);
  const outputSchema = { type: "object", additionalProperties: true } as const;
  let maxOutputTokens = options?.max_output_tokens ?? 4000;
  const retryMaxOutputTokens = Math.max(maxOutputTokens, options?.retry_max_output_tokens ?? maxOutputTokens);
  const createParams = (): ResponseCreateParamsNonStreaming => ({
    model,
    store: false,
    stream: false,
    max_output_tokens: maxOutputTokens,
    input: [
      { role: "system", content: safeSystem },
      { role: "user", content: safeUser },
    ],
    text: {
      format: {
        type: "json_schema",
        name: "summary_output",
        strict: false,
        schema: outputSchema,
      },
    },
  });
  const initialInput = `${safeSystem}\n\n${safeUser}`;
  const initialBound = await options?.beforeCall?.({ input: initialInput, maxOutputTokens, purpose: "initial" });
  if (typeof initialBound === "number") maxOutputTokens = Math.max(1, Math.floor(initialBound));

  let response: Awaited<ReturnType<OpenAI["responses"]["create"]>>;
  let phase: SummaryFailureDiagnostics["phase"] = "initial";
  try {
    response = await openai.responses.create(createParams());
  } catch (error) {
    if (isContextLimitError(error)) throw new SummaryModelError("PROVIDER_CONTEXT_LIMIT", providerErrorDiagnostics(model, error, "initial"));
    if (isTimeoutError(error)) {
      throw new SummaryModelError("PROVIDER_TIMEOUT", providerErrorDiagnostics(model, error, "initial"));
    }
    if (!isSchemaUnsupported(error)) {
      throw new SummaryModelError("PROVIDER_REQUEST_FAILED", providerErrorDiagnostics(model, error, "initial"));
    }

    // Compatibility fallback consumes the sole retry attempt; do not regenerate after it.
    phase = "compatibility_fallback";
    const fallbackBound = await options?.beforeCall?.({ input: initialInput, maxOutputTokens, purpose: "initial" });
    if (typeof fallbackBound === "number") maxOutputTokens = Math.max(1, Math.floor(fallbackBound));
    const fallbackParams = {
      ...createParams(),
      text: { format: { type: "json_object" as const } },
    } as ResponseCreateParamsNonStreaming;
    try {
      response = await openai.responses.create(fallbackParams);
    } catch (fallbackError) {
      if (isContextLimitError(fallbackError)) throw new SummaryModelError("PROVIDER_CONTEXT_LIMIT", providerErrorDiagnostics(model, fallbackError, phase));
      if (isTimeoutError(fallbackError)) {
        throw new SummaryModelError("PROVIDER_TIMEOUT", providerErrorDiagnostics(model, fallbackError, phase));
      }
      throw new SummaryModelError("PROVIDER_REQUEST_FAILED", providerErrorDiagnostics(model, fallbackError, phase));
    }
  }

  const initialUsage = readUsageSummary("usage" in response ? response.usage : undefined);
  addUsage(initialUsage);
  await options?.onCompletedCall?.(initialUsage, "initial", hasCompleteUsage(response));
  const text = "output_text" in response ? response.output_text || "" : "";
  const reason = parseReason(text);
  const diagnostics = responseDiagnostics(model, response, text, phase, reason);
  if (diagnostics.incompleteReason === "max_output_tokens") {
    if (phase === "compatibility_fallback" || retryMaxOutputTokens <= maxOutputTokens) {
      throw new SummaryModelError("MODEL_OUTPUT_INCOMPLETE", diagnostics);
    }
  }
  // A provider response marked incomplete is never accepted, even if the
  // truncated prefix happens to be syntactically valid JSON.
  const parsed = diagnostics.incompleteReason === "max_output_tokens" ? null : extractJsonObject<T>(text);
  if (parsed) return { data: parsed, usage: usageTotal };

  if (phase === "compatibility_fallback") {
    throw new SummaryModelError(reason === "empty" ? "MODEL_EMPTY_OUTPUT" : "MODEL_INVALID_JSON", diagnostics);
  }

  const regenerationInstruction = "Regenerate the complete response using all of the original instructions and source content. Return a JSON object only.";
  const regenerationUser = `${regenerationInstruction}\n\n${safeUser}`;
  let repairOutputTokens = retryMaxOutputTokens;
  const repairBound = await options?.beforeCall?.({
    input: `${safeSystem}\n\n${regenerationUser}`,
    maxOutputTokens: repairOutputTokens,
    purpose: "json_repair",
  });
  if (typeof repairBound === "number") repairOutputTokens = Math.max(1, Math.floor(repairBound));

  let repair: Awaited<ReturnType<OpenAI["responses"]["create"]>>;
  try {
    repair = await openai.responses.create({
      ...createParams(),
      max_output_tokens: repairOutputTokens,
      input: [
        { role: "system", content: safeSystem },
        { role: "user", content: regenerationUser },
      ],
    });
  } catch (error) {
    if (isContextLimitError(error)) throw new SummaryModelError("PROVIDER_CONTEXT_LIMIT", providerErrorDiagnostics(model, error, "json_repair"));
    if (isTimeoutError(error)) {
      throw new SummaryModelError("PROVIDER_TIMEOUT", providerErrorDiagnostics(model, error, "json_repair"));
    }
    throw new SummaryModelError("PROVIDER_REQUEST_FAILED", providerErrorDiagnostics(model, error, "json_repair"));
  }

  const repairUsage = readUsageSummary("usage" in repair ? repair.usage : undefined);
  addUsage(repairUsage);
  await options?.onCompletedCall?.(repairUsage, "json_repair", hasCompleteUsage(repair));
  const repairText = "output_text" in repair ? repair.output_text || "" : "";
  const repairDiagnostics = responseDiagnostics(model, repair, repairText, "json_repair", parseReason(repairText));
  if (repairDiagnostics.incompleteReason === "max_output_tokens") {
    throw new SummaryModelError("MODEL_OUTPUT_INCOMPLETE", repairDiagnostics);
  }
  const repaired = extractJsonObject<T>(repairText);
  if (!repaired) {
    throw new SummaryModelError(
      "MODEL_REPAIR_INVALID_JSON",
      repairDiagnostics,
    );
  }
  return { data: repaired, usage: usageTotal };
}
