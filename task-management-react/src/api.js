const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");

const request = async (endpoint, options = {}) => {
  let response;
  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {})
      }
    });
  } catch {
    throw new Error("Cannot connect to the API. Make sure the backend is running and VITE_API_URL is correct.");
  }

  const contentType = response.headers.get("content-type") || "";
  let data = {};
  if (contentType.includes("application/json")) {
    data = await response.json().catch(() => ({}));
  } else {
    const message = await response.text().catch(() => "");
    data = message ? { message } : {};
  }

  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}.`);
  }
  return data;
};

export const registerUser = (userData) =>
  request("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(userData)
  });

export const loginUser = (credentials) =>
  request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(credentials)
  });

export const getTasks = (token) =>
  request("/api/tasks", {
    headers: { Authorization: `Bearer ${token}` }
  });

export const getTask = (token, id) =>
  request(`/api/tasks/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${token}` }
  });

export const createTask = (token, task) =>
  request("/api/tasks", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(task)
  });

export const updateTask = (token, id, task) =>
  request(`/api/tasks/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(task)
  });

export const deleteTask = (token, id) =>
  request(`/api/tasks/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` }
  });
