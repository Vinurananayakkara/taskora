import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  CalendarDays,
  GripVertical,
  MoreHorizontal,
} from "lucide-react";
import type { Task } from "../../types/tasks";

interface Props {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({
  task,
  onEdit,
  onDelete,
}: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.45 : 1,
  };

  const dueDate = new Date(`${task.dueDate}T00:00:00`);

  return (
    <article
      ref={setNodeRef}
      style={style}
      className="kanban-task-card"
    >
      <div className="task-card-top">
        <span className={`kanban-priority ${task.priority.toLowerCase()}`}>
          <i />
          {task.priority}
        </span>

        <div className="task-card-actions">
          <button
            {...attributes}
            {...listeners}
            className="drag-handle"
            aria-label="Drag task"
          >
            <GripVertical size={16} />
          </button>

          <button
            className="task-more"
            onClick={() => onEdit(task)}
            aria-label="Edit task"
          >
            <MoreHorizontal size={17} />
          </button>
        </div>
      </div>

      <h3>{task.title}</h3>
      <p className="task-card-description">
        {task.description}
      </p>

      <div className="task-tags">
        {task.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <div className="task-card-footer">
        <div className="task-assignee">
          <span
            className="assignee-avatar"
            style={{ background: task.assignee.color }}
          >
            {task.assignee.initials}
          </span>
          <span>{task.assignee.name}</span>
        </div>

        <span className="task-date">
          <CalendarDays size={13} />
          {dueDate.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })}
        </span>
      </div>

      <button
        className="task-delete"
        onClick={() => onDelete(task.id)}
      >
        Delete task
      </button>
    </article>
  );
}
