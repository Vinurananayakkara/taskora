import { useDroppable } from "@dnd-kit/core";
import { Plus } from "lucide-react";
import type { Task, TaskStatus } from "../../types/tasks";
import TaskCard from "./TaskCard";

interface Props {
  id: TaskStatus;
  title: string;
  tasks: Task[];
  onAdd: (status: TaskStatus) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function KanbanColumn({
  id,
  title,
  tasks,
  onAdd,
  onEdit,
  onDelete,
}: Props) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <section className="kanban-column">
      <div className="kanban-column-heading">
        <div className="kanban-column-title">
          <span className={`column-indicator ${id.toLowerCase()}`} />
          <h2>{title}</h2>
          <span className="column-count">{tasks.length}</span>
        </div>

        <button
          className="column-add"
          onClick={() => onAdd(id)}
          aria-label={`Add task to ${title}`}
        >
          <Plus size={17} />
        </button>
      </div>

      <div
        ref={setNodeRef}
        className={`kanban-column-content ${isOver ? "column-over" : ""}`}
      >
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}

        {tasks.length === 0 && (
          <div className="kanban-empty">
            Drop tasks here
          </div>
        )}

        <button
          className="kanban-add-task"
          onClick={() => onAdd(id)}
        >
          <Plus size={15} />
          Add a task
        </button>
      </div>
    </section>
  );
}
