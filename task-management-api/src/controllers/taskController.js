const { pool } = require("../config/db");

const validStatuses = ["pending", "in-progress", "completed"];

const createTask = async (req, res) => {
  try {
    const { title, description = "", status = "pending" } = req.body;

    if (!title || !title.trim())
      return res.status(400).json({ message: "Task title is required." });

    if (!validStatuses.includes(status))
      return res.status(400).json({ message: "Invalid task status." });

    const result = await pool.query(
      `INSERT INTO tasks (user_id, title, description, status)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [req.user.id, title.trim(), description.trim(), status]
    );

    res.status(201).json({
      message: "Task created successfully.",
      task: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create task." });
  }
};

const getTasks = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM tasks
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [req.user.id]
    );
    res.json({ tasks: result.rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch tasks." });
  }
};

const getTaskById = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM tasks
       WHERE id = $1 AND user_id = $2`,
      [req.params.id, req.user.id]
    );

    if (!result.rows.length)
      return res.status(404).json({ message: "Task not found." });

    res.json({ task: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch task." });
  }
};

const updateTask = async (req, res) => {
  try {
    const { title, description = "", status } = req.body;

    if (!title || !title.trim())
      return res.status(400).json({ message: "Task title is required." });

    if (!validStatuses.includes(status))
      return res.status(400).json({ message: "Invalid task status." });

    const result = await pool.query(
      `UPDATE tasks
       SET title = $1,
           description = $2,
           status = $3,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $4 AND user_id = $5
       RETURNING *`,
      [title.trim(), description.trim(), status, req.params.id, req.user.id]
    );

    if (!result.rows.length)
      return res.status(404).json({ message: "Task not found." });

    res.json({
      message: "Task updated successfully.",
      task: result.rows[0]
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update task." });
  }
};

const deleteTask = async (req, res) => {
  try {
    const result = await pool.query(
      `DELETE FROM tasks
       WHERE id = $1 AND user_id = $2
       RETURNING id`,
      [req.params.id, req.user.id]
    );

    if (!result.rows.length)
      return res.status(404).json({ message: "Task not found." });

    res.json({ message: "Task deleted successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete task." });
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
};
