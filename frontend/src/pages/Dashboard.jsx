import { CheckCircle2, Clock3, ListTodo, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { apiRequest } from "../api/client.js";
import TaskList from "../components/TaskList.jsx";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [counts, setCounts] = useState({ completed: 0, pending: 0, overdue: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await apiRequest("/tasks/my-dashboard");
      setTasks(data.tasks);
      setCounts(data.counts);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const updateStatus = async (task, status) => {
    const data = await apiRequest(`/tasks/${task._id}`, {
      method: "PATCH",
      body: { status }
    });
    setTasks((current) =>
      current.map((item) => (item._id === task._id ? data.task : item))
    );
    loadDashboard();
  };

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Workspace</p>
          <h1>Dashboard</h1>
        </div>
        <button className="secondary-button" type="button" onClick={loadDashboard}>
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error ? <div className="alert error">{error}</div> : null}

      <div className="stats-grid">
        <article className="stat-card">
          <ListTodo size={22} />
          <span>Pending</span>
          <strong>{counts.pending}</strong>
        </article>
        <article className="stat-card">
          <CheckCircle2 size={22} />
          <span>Completed</span>
          <strong>{counts.completed}</strong>
        </article>
        <article className="stat-card danger-stat">
          <Clock3 size={22} />
          <span>Overdue</span>
          <strong>{counts.overdue}</strong>
        </article>
      </div>

      <div className="section-heading">
        <h2>My tasks</h2>
      </div>

      {loading ? (
        <div className="screen-message compact">Loading tasks...</div>
      ) : (
        <TaskList tasks={tasks} onStatusChange={updateStatus} />
      )}
    </section>
  );
};

export default Dashboard;
