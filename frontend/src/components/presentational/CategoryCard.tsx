interface CategoryCardProps {
  taskCount: number;
  name: string;
  progress: number;
}

export function CategoryCard({ taskCount, name, progress }: CategoryCardProps) {
  return (
    <div className="category-card">
      <span className="category-card__count">{taskCount} tasks</span>
      <h3 className="category-card__name">{name}</h3>
      <div className="category-card__progress-track">
        <div className="category-card__progress-fill" style={{ width: `${progress * 100}%` }} />
      </div>
    </div>
  );
}
