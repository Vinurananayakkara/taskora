import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { Task, TaskPriority, TaskStatus } from "../../types/tasks";

interface Props {
  open: boolean;
  task?: Task | null;
  defaultStatus: TaskStatus;
  onClose: () => void;
  onSave: (task: Task) => void;
}

export default function TaskModal({
  open,
  task,
  defaultStatus,
  onClose,
  onSave,
}: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("MEDIUM");
  const [status, setStatus] = useState<TaskStatus>(defaultStatus);
  const [dueDate, setDueDate] = useState("2026-12-20");

  useEffect(() => {
    if (!open) return;

    setTitle(task?.title ?? "");
    setDescription(task?.description ?? "");
    setPriority(task?.priority ?? "MEDIUM");
    setStatus(task?.status ?? defaultStatus);
    setDueDate(task?.dueDate ?? "2026-12-20");
  }, [open, task, defaultStatus]);

  if (!open) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({
      id: task?.id ?? `task-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      priority,
      status,
      dueDate,
      assignee: task?.assignee ?? {
        name: "Vinura Nanayakkara",
        initials: "VN",
        color: "#D8EEE7",
      },
      tags: task?.tags ?? ["General"],
    });

    onClose();
  }

  return (
    <div className="kanban-modal-backdrop" onMouseDown={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}>
      <form className="kanban-modal" onSubmit={handleSubmit}>
        <div className="kanban-modal-heading">
          <div>
            <span className="card-eyebrow">
              TASK MANAGEMENT
            </span>
            <h2>{task ? "Edit task" : "Create task"}</h2>
          </div>

          <button type="button" onClick={onClose} className="modal-close">
            <X size={19} />
          </button>
        </div>

        <label htmlFor="kanban-title">Task title</label>
        <input
          id="kanban-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          required
          autoFocus
        />

        <label htmlFor="kanban-description">Description</label>
        <textarea
          id="kanban-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add some details..."
          rows={3}
        />

        <div className="kanban-form-grid">
          <div>
            <label htmlFor="kanban-status">Status</label>
            <select
              id="kanban-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
            >
              <option value="TODO">To do</option>
              <option value="IN_PROGRESS">In progress</option>
              <option value="DONE">Done</option>
            </select>
          </div>

          <div>
            <label htmlFor="kanban-priority">Priority</label>
            <select
              id="kanban-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>
          </div>
        </div>

        <label htmlFor="kanban-date">Due date</label>
        <input
          id="kanban-date"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <div className="kanban-modal-actions">
          <button type="button" className="secondary-action" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="primary-action" disabled={!title.trim()}>
            {task ? "Save changes" : "Create task"}
          </button>
        </div>
      </form>
    </div>
  );
}
