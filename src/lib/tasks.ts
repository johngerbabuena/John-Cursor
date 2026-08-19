export type LabTask = {
  id: string;
  title: string;
  done: boolean;
};

export const STARTER_TASKS: LabTask[] = [
  { id: "run", title: "Run the lab locally (`npm install` then `npm run dev`)", done: false },
  { id: "edit", title: "Ask Cursor to add a feature to this app", done: false },
  { id: "cloud", title: "Send a follow-up to this Cloud Agent from the PR", done: false },
];

const STORAGE_KEY = "john-cursor-lab-tasks";

export function loadTasks(): LabTask[] {
  if (typeof window === "undefined") {
    return STARTER_TASKS;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return STARTER_TASKS;
    }
    const parsed = JSON.parse(raw) as LabTask[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return STARTER_TASKS;
    }
    return parsed;
  } catch {
    return STARTER_TASKS;
  }
}

export function saveTasks(tasks: LabTask[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function remainingCount(tasks: LabTask[]): number {
  return tasks.filter((task) => !task.done).length;
}
