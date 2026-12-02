import Anthropic from "@anthropic-ai/sdk";
import { describe, expect, it } from "vitest";
import { AgentError, mapAnthropicError, NO_CREDIT } from "@/server/integrations/anthropic";

const bad = (message: string) => new Anthropic.BadRequestError(400, { type: "error", error: { type: "invalid_request_error", message } }, message, new Headers());

describe("Anthropic errors", () => {
  it("an empty credit balance pauses and retries instead of failing", () => {
    const e = mapAnthropicError(bad("Your credit balance is too low to access the Anthropic API. Please go to Plans & Billing to upgrade or purchase credits.")) as AgentError;
    expect(e.code).toBe(NO_CREDIT);
    expect(e.retryable).toBe(true);
  });
  it("other bad requests still fail", () => {
    const e = mapAnthropicError(bad("max_tokens: too large")) as AgentError;
    expect(e.code).toBe("BAD_REQUEST");
    expect(e.retryable).toBe(false);
  });
});
