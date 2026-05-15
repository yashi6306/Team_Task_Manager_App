import { CalendarClock, FolderKanban, Inbox, Trash2, UserRound } from "lucide-react";
import EmptyState from "./EmptyState.jsx";
import StatusBadge from "./StatusBadge.jsx";

const formatDate = (date) =>
  new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(date));

const isOverdue = (task) => task.status !== "Done" && new Date(task.dueDate) < new Date();

const getDaysUntilDue = (date) => {
  const due = new Date(date);
  const today = new Date();
  due.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  return Math.ceil((due - today) / (1000 * 60 * 60 * 24));
};

const dueLabel = (task) => {
  if (task.status === "Done") return "Completed";
  const days = getDaysUntilDue(task.dueDate);
  if (days < 0) return `${Math.abs(days)}d overdue`;
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  return `${days}d left`;
};

const TaskList = ({ tasks, onStatusChange, onDelete, canDelete = false }) => {
  if (!tasks.length) {
    return (
      <EmptyState
        icon={Inbox}
        title="No tasks in this view"
        message="Adjust filters or create a task to start filling this workspace."
      />
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article className={`task-row ${isOverdue(task) ? "overdue" : ""}`} key={task._id}>
          <div className="task-main">
            <div className="task-title-line">
              <h3>{task.title}</h3>
              <StatusBadge status={task.status} />
              <span className={`due-pill ${isOverdue(task) ? "is-late" : ""}`}>
                {dueLabel(task)}
              </span>
            </div>
            {task.description ? <p>{task.description}</p> : null}
            <div className="task-meta">
              <span>
                <FolderKanban size={15} />
                {task.project?.name}
              </span>
              <span>
                <UserRound size={15} />
                {task.assignedTo?.name}
              </span>
              <span className="date-chip">
                <CalendarClock size={15} />
                {formatDate(task.dueDate)}
              </span>
            </div>
          </div>

          <div className="task-actions">
            <select
              aria-label="Task status"
              value={task.status}
              onChange={(event) => onStatusChange(task, event.target.value)}
            >
              <option>Todo</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>
            {canDelete ? (
              <button className="icon-button danger" type="button" onClick={() => onDelete(task)} title="Delete task">
                <Trash2 size={17} />
              </button>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
};

export default TaskList;
