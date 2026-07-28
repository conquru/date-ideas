const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

function authHeaders() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function handle(res) {
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.detail || "Ошибка запроса");
  }
  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  fileUrl: (path) => (path ? `${API_URL}${path}` : null),

  register: (username, password) =>
    fetch(`${API_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    }).then(handle),

  login: (username, password) =>
    fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    }).then(handle),

  me: () => fetch(`${API_URL}/api/auth/me`, { headers: authHeaders() }).then(handle),

  updateAvatar: (file) => {
    const form = new FormData();
    form.append("avatar", file);
    return fetch(`${API_URL}/api/auth/avatar`, {
      method: "PUT",
      headers: authHeaders(),
      body: form,
    }).then(handle);
  },

  getIdeas: () => fetch(`${API_URL}/api/ideas`, { headers: authHeaders() }).then(handle),

  getRandomIdea: () =>
    fetch(`${API_URL}/api/ideas/random`, { headers: authHeaders() }).then(handle),

  getIdea: (id) => fetch(`${API_URL}/api/ideas/${id}`, { headers: authHeaders() }).then(handle),

  createIdea: (fields) =>
    fetch(`${API_URL}/api/ideas`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify(fields),
    }).then(handle),

  updateIdea: (id, fields) =>
    fetch(`${API_URL}/api/ideas/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify(fields),
    }).then(handle),

  deleteIdea: (id) =>
    fetch(`${API_URL}/api/ideas/${id}`, {
      method: "DELETE",
      headers: authHeaders(),
    }).then(handle),
};
