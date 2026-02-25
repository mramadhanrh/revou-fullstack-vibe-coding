import type { Task } from "../../types/Task";
import { TaskItem } from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  onToggleTask: (id: string) => void;
}

export function TaskList({ tasks, loading, error, onToggleTask }: TaskListProps) {
  if (loading) return <p className="task-list__status">Loading tasks...</p>;
  if (error) return <p className="task-list__error">{error}</p>;
  if (tasks.length === 0)
    return <p className="task-list__status">No tasks yet. Tap + to add one!</p>;

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggleTask} />
      ))}
    </div>
  );
}
