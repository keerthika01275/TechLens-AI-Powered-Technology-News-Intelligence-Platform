const API_BASE_URL =
  "http://127.0.0.1:8000";

export async function fetchHealth() {
  const response = await fetch(
    `${API_BASE_URL}/health`
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch API health"
    );
  }

  return response.json();
}

export async function fetchTechnologies() {
  const response = await fetch(
    "http://127.0.0.1:8000/api/technologies/"
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch technologies"
    );
  }

  return response.json();
}

export async function fetchTechnology(
  id: string
) {
  const response = await fetch(
    `http://127.0.0.1:8000/api/technologies/${id}`
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch technology"
    );
  }

  return response.json();
}