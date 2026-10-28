const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

export async function request(path, { method = "GET", body } = {}) {
  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    // fetch only throws when the server can't be reached at all
    throw new Error("Cannot reach the server. Is the backend running?");
  }

  if (res.status === 204) return null; // delete answers with no body

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const detail = data?.errors?.join(", ");
    throw new Error(
      detail || data?.message || `Request failed (${res.status})`,
    );
  }
  return data;
}
