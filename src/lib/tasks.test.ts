import { describe, expect, it } from "vitest";
import { remainingCount, STARTER_TASKS, type LabTask } from "./tasks";

describe("remainingCount", () => {
  it("counts unfinished tasks", () => {
    const tasks: LabTask[] = [
      { id: "a", title: "One", done: true },
      { id: "b", title: "Two", done: false },
      { id: "c", title: "Three", done: false },
    ];
    expect(remainingCount(tasks)).toBe(2);
  });

  it("starts with three starter tasks", () => {
    expect(STARTER_TASKS).toHaveLength(3);
    expect(remainingCount(STARTER_TASKS)).toBe(3);
  });
});
