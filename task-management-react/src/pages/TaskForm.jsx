
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createTask, getTask, updateTask } from "../api";

export default function TaskForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const editing = Boolean(id);
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending",
  });

  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!editing) return;

    getTask(token, id)
      .then((data) => {
        setForm({
          title: data.task.title,
          description: data.task.description || "",
          status: data.task.status,
        });
      })
      .catch((err) => {
        setError(err.message || "Failed to load task.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id, editing, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Task title is required.");
      return;
    }

    try {
      setSaving(true);

      const taskData = {
        title: form.title.trim(),
        description: form.description.trim(),
        status: form.status,
      };

      if (editing) {
        await updateTask(token, id, taskData);
      } else {
        await createTask(token, taskData);
      }

      navigate("/tasks");
    } catch (err) {
      setError(err.message || "Failed to save task.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="status">Loading task...</div>;
  }

  return (
    <div className="form-page">
      <form className="form-card" onSubmit={submit}>
        <h1>{editing ? "Edit Task" : "Create Task"}</h1>

        {error && <div className="error">{error}</div>}

        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter task title"
          required
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows="5"
          value={form.description}
          onChange={handleChange}
          placeholder="Enter task description"
        />

        <label htmlFor="status">Status</label>
        <select
          id="status"
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <div className="form-actions">
          <button
            type="submit"
            className="primary-btn"
            disabled={saving}
          >
            {saving
              ? "Saving..."
              : editing
              ? "Update Task"
              : "Create Task"}
          </button>

          <button
            type="button"
            className="secondary-btn"
            onClick={() => navigate("/tasks")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
