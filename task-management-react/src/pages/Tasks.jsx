
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTasks, deleteTask } from "../api";

export default function Tasks() {
  const token = localStorage.getItem("token");

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getTasks(token);
      setTasks(Array.isArray(data.tasks) ? data.tasks : []);

    } catch (err) {
      setError(err.message || "Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await deleteTask(token, id);

      setTasks((current) =>
        current.filter((task) => String(task.id) !== String(id))
      );

    } catch (err) {
      setError(err.message || "Failed to delete task.");
    }
  };

  if (loading) {
    return <div className="status">Loading tasks...</div>;
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>My Tasks</h1>
          <p>Manage your tasks efficiently.</p>
        </div>

        <Link to="/tasks/new" className="primary-btn link-btn">
          + Add Task
        </Link>
      </div>

      {error && <div className="error">{error}</div>}

      {!tasks.length ? (
        <div className="empty">
          <h2>No tasks yet</h2>
          <p>Create your first task.</p>

          <Link to="/tasks/new" className="primary-btn link-btn">
            Create Task
          </Link>
        </div>
      ) : (
        <div className="task-grid">
          {tasks.map((task) => (
            <div className="task-card" key={task.id}>
              <div className="task-top">
                <h2>{task.title}</h2>

                <span className={`status-badge ${task.status}`}>
                  {task.status}
                </span>
              </div>

              <p>{task.description || "No description"}</p>

              <div className="task-actions">
                <Link
                  to={`/tasks/${task.id}`}
                  className="secondary-btn"
                >
                  View
                </Link>

                <Link
                  to={`/tasks/${task.id}/edit`}
                  className="secondary-btn"
                >
                  Edit
                </Link>

                <button
                  onClick={() => remove(task.id)}
                  className="danger-btn"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
