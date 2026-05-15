export const Skeleton = ({ className = "" }) => {
  return <div className={`skeleton ${className}`} aria-hidden="true" />;
};

export const StatSkeletonGrid = () => (
  <div className="stats-grid">
    {[1, 2, 3, 4, 5].map((item) => (
      <div className={`stat-card skeleton-card ${item === 5 ? "wide-stat" : ""}`} key={item}>
        <Skeleton className="skeleton-icon" />
        <Skeleton className="skeleton-line short" />
        <Skeleton className="skeleton-number" />
        <Skeleton className="skeleton-line" />
      </div>
    ))}
  </div>
);

export const TaskSkeletonList = ({ count = 4 }) => (
  <div className="task-list" aria-label="Loading tasks">
    {Array.from({ length: count }).map((_, index) => (
      <article className="task-row skeleton-task" key={index}>
        <div className="task-main">
          <Skeleton className="skeleton-line title" />
          <Skeleton className="skeleton-line" />
          <Skeleton className="skeleton-line short" />
        </div>
        <Skeleton className="skeleton-control" />
      </article>
    ))}
  </div>
);

export const ProjectSkeletonGrid = ({ count = 6 }) => (
  <div className="project-grid" aria-label="Loading projects">
    {Array.from({ length: count }).map((_, index) => (
      <article className="project-card skeleton-project" key={index}>
        <Skeleton className="skeleton-icon" />
        <Skeleton className="skeleton-line title" />
        <Skeleton className="skeleton-line" />
        <Skeleton className="skeleton-line short" />
      </article>
    ))}
  </div>
);
