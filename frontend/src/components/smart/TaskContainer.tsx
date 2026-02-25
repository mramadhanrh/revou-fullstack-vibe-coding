import { useState, useEffect, useCallback } from "react";
import { fetchTasks, createTask } from "../../services/taskService";
import { TaskForm } from "../presentational/TaskForm";
import { TaskList } from "../presentational/TaskList";
import { CategoryCard } from "../presentational/CategoryCard";
import { FloatingActionButton } from "../presentational/FloatingActionButton";
import { Sidebar } from "../presentational/Sidebar";
import type { Task } from "../../types/Task";

export function TaskContainer() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchTasks();
      setTasks(data);
    } catch {
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      const newTask = await createTask({ title, description });
      setTasks((prev) => [...prev, newTask]);
      setTitle("");
      setDescription("");
      setShowForm(false);
    } catch {
      setError("Failed to create task");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    );
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const businessTasks = tasks.filter((_, i) => i % 2 === 0);
  const personalTasks = tasks.filter((_, i) => i % 2 !== 0);
  const businessProgress = businessTasks.length
    ? businessTasks.filter((t) => t.completed).length / businessTasks.length
    : 0;
  const personalProgress = personalTasks.length
    ? personalTasks.filter((t) => t.completed).length / personalTasks.length
    : 0;

  return (
    <div className="app-layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="main-screen">
        <header className="main-header">
          <button
            className="menu-button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="15" y2="12" />
              <line x1="3" y1="18" x2="18" y2="18" />
            </svg>
          </button>
          <h1 className="greeting">What's up, Joy!</h1>
        </header>

        <section className="categories-section">
          <h2 className="section-label">CATEGORIES</h2>
          <div className="categories-row">
            <CategoryCard
              taskCount={businessTasks.length || 85}
              name="Business"
              progress={businessProgress || 0.65}
            />
            <CategoryCard
              taskCount={personalTasks.length || 12}
              name="Personal"
              progress={personalProgress || 0.4}
            />
          </div>
        </section>

        <section className="tasks-section">
          <h2 className="section-label">
            TODAY'S TASKS
            {totalCount > 0 && (
              <span className="section-label__count">
                {completedCount}/{totalCount}
              </span>
            )}
          </h2>
          <TaskList tasks={tasks} loading={loading} error={error} onToggleTask={handleToggleTask} />
        </section>

        <FloatingActionButton onClick={() => setShowForm(true)} />

        <TaskForm
          title={title}
          description={description}
          onTitleChange={setTitle}
          onDescriptionChange={setDescription}
          onSubmit={handleSubmit}
          onClose={() => setShowForm(false)}
          submitting={submitting}
          isOpen={showForm}
        />
      </main>
    </div>
  );
}
