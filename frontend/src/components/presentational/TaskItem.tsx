import type { Task } from "../../types/Task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
}

export function TaskItem({ task, onToggle }: TaskItemProps) {
  return (
    <div className="task-item" onClick={() => onToggle(task.id)}>
      <button
        className={`task-item__checkbox ${task.completed ? "task-item__checkbox--checked" : ""}`}
        aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
      >
        {task.completed && (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </button>
      <span className={`task-item__title ${task.completed ? "task-item__title--completed" : ""}`}>
        {task.title}
      </span>
    </div>
  );
}
