const API_BASE_URL = "http://127.0.0.1:8000";

function getAuthHeaders(): HeadersInit {
  if (typeof window === "undefined") return { "Content-Type": "application/json" };
  const token = localStorage.getItem("techlens_token");
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function fetchHealth() {
  try {
    const res = await fetch(`${API_BASE_URL}/health`);
    if (!res.ok) return { status: "offline" };
    return res.json();
  } catch (e) {
    return { status: "offline" };
  }
}

export async function fetchTechnologies() {
  const res = await fetch(`${API_BASE_URL}/api/technologies/`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to fetch technologies");
  return res.json();
}

export async function fetchTechnology(id: string) {
  const res = await fetch(`${API_BASE_URL}/api/technologies/${id}`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to fetch technology details");
  return res.json();
}

export async function fetchNews(source?: string, technologyId?: number) {
  let url = `${API_BASE_URL}/api/news/?skip=0&limit=50`;
  if (source) url += `&source=${encodeURIComponent(source)}`;
  if (technologyId) url += `&technology_id=${technologyId}`;
  const res = await fetch(url, { headers: getAuthHeaders() });
  if (!res.ok) throw new Error("Failed to fetch news articles");
  return res.json();
}

export async function triggerNewsCollection() {
  const res = await fetch(`${API_BASE_URL}/api/news/collect`, {
    method: "POST",
    headers: getAuthHeaders(),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || "Failed to trigger news collection");
  }
  return res.json();
}

export async function fetchResearchPapers(technologyId?: number) {
  let url = `${API_BASE_URL}/api/research/?limit=50`;
  if (technologyId) url += `&technology_id=${technologyId}`;
  const res = await fetch(url, { headers: getAuthHeaders() });
  if (!res.ok) throw new Error("Failed to fetch research papers");
  return res.json();
}

export async function fetchGitHubProjects(technologyId?: number) {
  let url = `${API_BASE_URL}/api/projects/?limit=50`;
  if (technologyId) url += `&technology_id=${technologyId}`;
  const res = await fetch(url, { headers: getAuthHeaders() });
  if (!res.ok) throw new Error("Failed to fetch GitHub projects");
  return res.json();
}

export async function fetchBookmarks() {
  const res = await fetch(`${API_BASE_URL}/api/bookmarks/`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) return [];
  return res.json();
}

export async function addBookmark(articleId: number) {
  const res = await fetch(`${API_BASE_URL}/api/bookmarks/${articleId}`, {
    method: "POST",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to add bookmark");
  return res.json();
}

export async function removeBookmark(articleId: number) {
  const res = await fetch(`${API_BASE_URL}/api/bookmarks/${articleId}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to remove bookmark");
  return res.json();
}

export async function globalSearch(query: string) {
  const res = await fetch(`${API_BASE_URL}/api/search/?q=${encodeURIComponent(query)}`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Search failed");
  return res.json();
}

export async function summarizeText(text: string) {
  const res = await fetch(`${API_BASE_URL}/api/ai/summarize`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ text }),
  });
  if (!res.ok) throw new Error("AI Summarization failed");
  return res.json();
}

export async function fetchAiInsights(technologyName: string, description: string = "") {
  const res = await fetch(`${API_BASE_URL}/api/ai/insights`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ technology_name: technologyName, description }),
  });
  if (!res.ok) throw new Error("AI Insights failed");
  return res.json();
}

export async function registerUser(fullName: string, email: string, password: string) {
  const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ full_name: fullName, email, password }),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.detail || "Registration failed");
  }
  return res.json();
}

export async function loginUser(email: string, password: string) {
  const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.detail || "Login failed");
  }
  return res.json();
}

export async function fetchCurrentUser() {
  const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) return null;
  return res.json();
}

export async function fetchTechnologyGraph() {
  const res = await fetch(`${API_BASE_URL}/api/technologies/graph`, {
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error("Failed to fetch technology graph");
  return res.json();
}

export async function fetchLearningResources(technologyId?: number, level?: string) {
  let url = `${API_BASE_URL}/api/learning/`;
  const params = new URLSearchParams();
  if (technologyId) params.append("technology_id", String(technologyId));
  if (level) params.append("level", level);
  if (params.toString()) url += `?${params.toString()}`;

  const res = await fetch(url, { headers: getAuthHeaders() });
  if (!res.ok) throw new Error("Failed to fetch learning resources");
  return res.json();
}

export async function fetchCompanies(industry?: string) {
  let url = `${API_BASE_URL}/api/companies/`;
  if (industry) url += `?industry=${encodeURIComponent(industry)}`;
  const res = await fetch(url, { headers: getAuthHeaders() });
  if (!res.ok) throw new Error("Failed to fetch company profiles");
  return res.json();
}