export type PromptDraft = {
  role: string;
  context: string;
  audience: string;
  task: string;
  clarity: string;
};

export const EMPTY_DRAFT: PromptDraft = {
  role: "I'm a support specialist helping a customer.",
  context: "",
  audience: "Pro",
  task: "",
  clarity: "Keep it polite, clear, and concise. Avoid internal jargon.",
};

export const AUDIENCE_OPTIONS = ["Free", "Pro", "Ultra", "Teams"] as const;

export function assemblePrompt(draft: PromptDraft): string {
  const sections: Array<[string, string]> = [
    ["Role", draft.role],
    ["Context", draft.context],
    ["Audience", draft.audience],
    ["Task", draft.task],
    ["Clarity", draft.clarity],
  ];

  return sections
    .map(([label, value]) => `${label}: ${value.trim()}`)
    .join("\n\n");
}

export function isPromptReady(draft: PromptDraft): boolean {
  return draft.role.trim().length > 0 && draft.task.trim().length > 0;
}
