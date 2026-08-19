import { useEffect, useMemo, useState } from "react";
import {
  AUDIENCE_OPTIONS,
  EMPTY_DRAFT,
  assemblePrompt,
  isPromptReady,
  type PromptDraft,
} from "./lib/prompt";
import {
  loadTasks,
  remainingCount,
  saveTasks,
  type LabTask,
} from "./lib/tasks";

export default function App() {
  const [tasks, setTasks] = useState<LabTask[]>(loadTasks);
  const [draftTitle, setDraftTitle] = useState("");
  const [prompt, setPrompt] = useState<PromptDraft>(EMPTY_DRAFT);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const assembled = useMemo(() => assemblePrompt(prompt), [prompt]);
  const ready = isPromptReady(prompt);
  const left = remainingCount(tasks);

  function toggleTask(id: string) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  }

  function addTask() {
    const title = draftTitle.trim();
    if (!title) {
      return;
    }
    setTasks((current) => [
      ...current,
      { id: crypto.randomUUID(), title, done: false },
    ]);
    setDraftTitle("");
  }

  async function copyPrompt() {
    await navigator.clipboard.writeText(assembled);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="app">
      <header className="hero">
        <div>
          <p className="eyebrow">John Cursor Lab</p>
          <h1>A workspace to practice Cursor.</h1>
          <p className="lede">
            This repo is your local lab: a task board plus a structured prompt
            pad. Run it, change it, and send the next request from the pull
            request.
          </p>
        </div>
        <div className="stat">
          <strong>{left}</strong>
          <span>{left === 1 ? "task remaining" : "tasks remaining"}</span>
        </div>
      </header>

      <main className="grid">
        <section className="panel">
          <h2>Today</h2>
          <p className="hint">
            Starter tasks live in your browser. Check them off as you go.
          </p>
          <ul className="tasks">
            {tasks.map((task) => (
              <li key={task.id}>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                  id={task.id}
                />
                <label
                  htmlFor={task.id}
                  className={task.done ? "done" : undefined}
                >
                  {task.title}
                </label>
              </li>
            ))}
          </ul>
          <form
            className="add-row"
            onSubmit={(event) => {
              event.preventDefault();
              addTask();
            }}
          >
            <input
              value={draftTitle}
              onChange={(event) => setDraftTitle(event.target.value)}
              placeholder="Add a practice task"
              aria-label="New task"
            />
            <button className="ghost" type="submit">
              Add
            </button>
          </form>
        </section>

        <section className="panel">
          <h2>Prompt pad</h2>
          <p className="hint">
            Fill the fields, copy the prompt, then paste it into Cursor.
          </p>
          <div className="form">
            <label>
              Role
              <input
                value={prompt.role}
                onChange={(event) =>
                  setPrompt((current) => ({
                    ...current,
                    role: event.target.value,
                  }))
                }
              />
            </label>
            <label>
              Context
              <textarea
                value={prompt.context}
                onChange={(event) =>
                  setPrompt((current) => ({
                    ...current,
                    context: event.target.value,
                  }))
                }
                placeholder="What happened? What did you already check?"
              />
            </label>
            <label>
              Audience
              <select
                value={prompt.audience}
                onChange={(event) =>
                  setPrompt((current) => ({
                    ...current,
                    audience: event.target.value,
                  }))
                }
              >
                {AUDIENCE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Task
              <textarea
                value={prompt.task}
                onChange={(event) =>
                  setPrompt((current) => ({
                    ...current,
                    task: event.target.value,
                  }))
                }
                placeholder="What should Cursor produce?"
              />
            </label>
            <label>
              Clarity
              <input
                value={prompt.clarity}
                onChange={(event) =>
                  setPrompt((current) => ({
                    ...current,
                    clarity: event.target.value,
                  }))
                }
              />
            </label>
          </div>
          <pre className="preview">{assembled}</pre>
          <div className="actions">
            <button
              className="primary"
              type="button"
              onClick={() => void copyPrompt()}
              disabled={!ready}
            >
              Copy prompt
            </button>
            {copied ? <span className="status">Copied</span> : null}
          </div>
        </section>
      </main>

      <p className="footer">
        Next: <code>npm install</code> then <code>npm run dev</code>. Tests:
        <code> npm test</code>.
      </p>
    </div>
  );
}
