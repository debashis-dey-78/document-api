const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || `Request failed with status ${response.status}`);
  }

  return data;
}

export async function getDocuments() {
  const data = await request("/documents");
  return data.documents;
}

export async function createDocument(title, content) {
  return request("/documents", {
    method: "POST",
    body: JSON.stringify({ title, content }),
  });
}

export async function updateDocument(docId, title, content) {
  return request(`/documents/${docId}`, {
    method: "PUT",
    body: JSON.stringify({ title, content }),
  });
}

export async function deleteDocument(docId) {
  return request(`/documents/${docId}`, {
    method: "DELETE",
  });
}

export async function summarizeDocument(docId) {
  return request(`/documents/${docId}/summarize`, {
    method: "POST",
  });
}