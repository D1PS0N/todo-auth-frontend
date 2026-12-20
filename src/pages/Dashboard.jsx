import { useCallback, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import ErrorBanner from "../components/ErrorBanner";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import TaskSkeleton from "../components/TaskSkeleton";

// Backends differ on wrapping: accept [task] / { tasks } and task / { task }.
const asList = (data) => (Array.isArray(data) ? data : data?.tasks ?? []);
const asTask = (data) => data?.task ?? data;

function Dashboard() {
  const { request, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [loadFailed, setLoadFailed] = useState(false);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    setLoadFailed(false);
    try {
      setTasks(asList(await request("/api/tasks")));
    } catch (err) {
      setError(err.message);
      setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  }, [request]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const createTask = async (values) => {
    setError("");
    try {
      const created = asTask(
        await request("/api/tasks", { method: "POST", body: values })
      );
      setTasks((prev) => [created, ...prev]);
      return true;
    } catch (err) {
      setError(`Could not add the task. ${err.message}`);
      return false;
    }
  };

  const updateTask = async (id, changes) => {
    setError("");
    setBusyId(id);
    try {
      const updated = asTask(
        await request(`/api/tasks/${id}`, { method: "PUT", body: changes })
      );
      setTasks((prev) =>
        prev.map((t) => (t._id === id ? { ...t, ...changes, ...updated } : t))
      );
      return true;
    } catch (err) {
      setError(`Could not update the task. ${err.message}`);
      return false;
    } finally {
      setBusyId(null);
    }
  };

  const toggleTask = (task) =>
    updateTask(task._id, { isCompleted: !task.isCompleted });

  // The task leaves the UI only after the server confirms the deletion.
  const deleteTask = async (id) => {
    setError("");
    setBusyId(id);
    try {
      await request(`/api/tasks/${id}`, { method: "DELETE" });
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(`Could not delete the task. ${err.message}`);
    } finally {
      setBusyId(null);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <main className="dashboard">
      <header className="dash-header">
        <h1>Your tasks</h1>
        <button type="button" onClick={handleLogout}>
          Log out
        </button>
      </header>

      <ErrorBanner
        message={error}
        onDismiss={() => setError("")}
        onRetry={loadFailed ? loadTasks : undefined}
      />

      <div className="dash-layout">
        <TaskForm onCreate={createTask} />

        <section aria-label="Task list">
          {loading ? (
            <TaskSkeleton />
          ) : tasks.length === 0 && !loadFailed ? (
            <p className="empty">No tasks yet. Add your first task to get started.</p>
          ) : (
            <div className="grid">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  busy={busyId === task._id}
                  onToggle={toggleTask}
                  onSave={updateTask}
                  onDelete={deleteTask}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Dashboard;
