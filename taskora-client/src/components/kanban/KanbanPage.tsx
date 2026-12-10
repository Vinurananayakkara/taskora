import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
} from "lucide-react";

import { initialTasks } from "../../data/tasks";
import type { Task, TaskStatus } from "../../types/tasks";
import KanbanBoard from "./KanbanBoard";
import TaskModal from "./TaskModal";
import "./kanban.css";

export default function KanbanPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [query, setQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("ALL");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [defaultStatus, setDefaultStatus] = useState<TaskStatus>("TODO");

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        `${task.title} ${task.description} ${task.tags.join(" ")}`
          .toLowerCase()
          .includes(query.toLowerCase());

      const matchesPriority =
        priorityFilter === "ALL" || task.priority === priorityFilter;

      return matchesSearch && matchesPriority;
    });
  }, [tasks, query, priorityFilter]);

  function openCreate(status: TaskStatus = "TODO") {
    setEditingTask(null);
    setDefaultStatus(status);
    setModalOpen(true);
  }

  function openEdit(task: Task) {
    setEditingTask(task);
    setDefaultStatus(task.status);
    setModalOpen(true);
  }

  function saveTask(task: Task) {
    setTasks((previous) => {
      const exists = previous.some((item) => item.id === task.id);

      return exists
        ? previous.map((item) => item.id === task.id ? task : item)
        : [task, ...previous];
    });
  }

  function deleteTask(id: string) {
    setTasks((previous) => previous.filter((task) => task.id !== id));
  }

  return (
    <div className="kanban-page">
      <div className="kanban-page-header">
        <div>
          <div className="card-eyebrow">WORKSPACE / MY TASKS</div>
          <h1>My Tasks <span>✳</span></h1>
          <p>Organize your work and keep every project moving.</p>
        </div>

        <button className="primary-action" onClick={() => openCreate()}>
          <Plus size={17} />
          Create task
        </button>
      </div>

      <div className="kanban-toolbar">
        <div className="kanban-tabs">
          <button className="kanban-tab active">
            <LayoutGrid size={15} />
            Board
          </button>
          <button className="kanban-tab" disabled title="Coming soon">
            <List size={15} />
            List
          </button>
        </div>

        <div className="kanban-filters">
          <label className="kanban-search">
            <Search size={16} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tasks..."
            />
          </label>

          <label className="kanban-priority-filter">
            <SlidersHorizontal size={15} />
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              aria-label="Filter by priority"
            >
              <option value="ALL">All priorities</option>
              <option value="HIGH">High priority</option>
              <option value="MEDIUM">Medium priority</option>
              <option value="LOW">Low priority</option>
            </select>
          </label>
        </div>
      </div>

      <div className="kanban-summary">
        <span><b>{tasks.length}</b> total tasks</span>
        <span><i className="summary-dot todo-dot" /> {tasks.filter(t => t.status === "TODO").length} to do</span>
        <span><i className="summary-dot progress-dot" /> {tasks.filter(t => t.status === "IN_PROGRESS").length} in progress</span>
        <span><i className="summary-dot done-dot" /> {tasks.filter(t => t.status === "DONE").length} completed</span>
      </div>

      <KanbanBoard
        tasks={filteredTasks}
        onTasksChange={setTasks}
        onAdd={openCreate}
        onEdit={openEdit}
        onDelete={deleteTask}
      />

      <TaskModal
        open={modalOpen}
        task={editingTask}
        defaultStatus={defaultStatus}
        onClose={() => setModalOpen(false)}
        onSave={saveTask}
      />
    </div>
  );
}

