import { describe, expect, it } from "vitest";
import { assemblePrompt, isPromptReady, type PromptDraft } from "./prompt";

const sample: PromptDraft = {
  role: "I'm a billing support agent.",
  context: "The customer saw a charge they didn't expect.",
  audience: "Ultra",
  task: "Explain the charge and next steps.",
  clarity: "Polite and concise.",
};

describe("assemblePrompt", () => {
  it("joins labeled sections with blank lines", () => {
    expect(assemblePrompt(sample)).toBe(
      [
        "Role: I'm a billing support agent.",
        "Context: The customer saw a charge they didn't expect.",
        "Audience: Ultra",
        "Task: Explain the charge and next steps.",
        "Clarity: Polite and concise.",
      ].join("\n\n"),
    );
  });

  it("trims whitespace from each field", () => {
    expect(assemblePrompt({ ...sample, task: "  Draft a reply.  " })).toContain(
      "Task: Draft a reply.",
    );
  });
});

describe("isPromptReady", () => {
  it("requires a role and a task", () => {
    expect(isPromptReady(sample)).toBe(true);
    expect(isPromptReady({ ...sample, role: "   " })).toBe(false);
    expect(isPromptReady({ ...sample, task: "" })).toBe(false);
  });
});
