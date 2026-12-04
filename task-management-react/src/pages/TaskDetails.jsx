
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTask } from "../api";

export default function TaskDetails() {
  const { id } = useParams();
  const token = localStorage.getItem("token");

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    getTask(token, id)
      .then((data) => {
        setTask(data.task);
      })
      .catch((err) => {
        setError(err.message || "Failed to load task.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id, token]);

  if (loading) {
    return <div className="status">Loading task...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (!task) {
    return <div className="error">Task not found.</div>;
  }

  return (
    <div className="details-card">
      <h1>{task.title}</h1>

      <span className={`status-badge ${task.status}`}>
        {task.status}
      </span>

      <div className="details-section">
        <h3>Description</h3>
        <p>{task.description || "No description"}</p>
      </div>

      <div className="details-section">
        <h3>Created</h3>
        <p>
          {task.created_at
            ? new Date(task.created_at).toLocaleString()
            : "Not available"}
        </p>
      </div>

      <div className="details-section">
        <h3>Last Updated</h3>
        <p>
          {task.updated_at
            ? new Date(task.updated_at).toLocaleString()
            : "Not available"}
        </p>
      </div>

      <div className="task-actions">
        <Link
          to={`/tasks/${task.id}/edit`}
          className="primary-btn link-btn"
        >
          Edit Task
        </Link>

        <Link to="/tasks" className="secondary-btn link-btn">
          Back
        </Link>
      </div>
    </div>
  );
}
