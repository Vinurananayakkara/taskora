import { useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { Task, TaskStatus } from "../../types/tasks";
import KanbanColumn from "./KanbanColumn";
import TaskCard from "./TaskCard";

interface Props {
  tasks: Task[];
  onTasksChange: (tasks: Task[]) => void;
  onAdd: (status: TaskStatus) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const columns: { id: TaskStatus; title: string }[] = [
  { id: "TODO", title: "To do" },
  { id: "IN_PROGRESS", title: "In progress" },
  { id: "DONE", title: "Done" },
];

export default function KanbanBoard({
  tasks,
  onTasksChange,
  onAdd,
  onEdit,
  onDelete,
}: Props) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    })
  );

  const activeTask = tasks.find((task) => task.id === activeId);

  const groupedTasks = useMemo(
    () => ({
      TODO: tasks.filter((task) => task.status === "TODO"),
      IN_PROGRESS: tasks.filter((task) => task.status === "IN_PROGRESS"),
      DONE: tasks.filter((task) => task.status === "DONE"),
    }),
    [tasks]
  );

  function handleDragStart(event: DragStartEvent) {
    setActiveId(String(event.active.id));
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeTask = tasks.find((task) => task.id === String(active.id));
    if (!activeTask) return;

    const overId = String(over.id);

    const targetTask = tasks.find((task) => task.id === overId);

    const targetStatus = columns.some((column) => column.id === overId)
      ? (overId as TaskStatus)
      : targetTask?.status;

    if (!targetStatus) return;

    const updatedTasks = tasks.map((task) =>
      task.id === activeTask.id
        ? { ...task, status: targetStatus }
        : task
    );

    onTasksChange(updatedTasks);
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="kanban-board">
        {columns.map((column) => (
          <SortableContext
            key={column.id}
            items={groupedTasks[column.id].map((task) => task.id)}
            strategy={verticalListSortingStrategy}
          >
            <KanbanColumn
              id={column.id}
              title={column.title}
              tasks={groupedTasks[column.id]}
              onAdd={onAdd}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          </SortableContext>
        ))}
      </div>

      <DragOverlay>
        {activeTask ? (
          <div className="kanban-task-card kanban-drag-preview">
            <span
              className={`kanban-priority ${activeTask.priority.toLowerCase()}`}
            >
              <i />
              {activeTask.priority}
            </span>

            <h3>{activeTask.title}</h3>

            <p className="task-card-description">
              {activeTask.description}
            </p>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
