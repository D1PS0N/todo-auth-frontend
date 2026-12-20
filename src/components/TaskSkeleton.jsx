function TaskSkeleton({ count = 6 }) {
  return (
    <div className="grid" aria-busy="true" aria-label="Loading tasks">
      {Array.from({ length: count }).map((_, i) => (
        <div className="card skeleton" key={i}>
          <div className="sk-line sk-title" />
          <div className="sk-line" />
          <div className="sk-line sk-short" />
          <div className="sk-line sk-date" />
        </div>
      ))}
    </div>
  );
}

export default TaskSkeleton;
