const API_BASE = import.meta.env.VITE_API_URL || '';

/**
 * Sends edge data to the backend and returns the parsed response.
 */
export async function submitEdges(dataArray) {
  const response = await fetch(`${API_BASE}/bfhl`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: dataArray }),
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.error || `Server error: ${response.status}`);
  }

  return response.json();
}
