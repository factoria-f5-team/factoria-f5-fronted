// Base preparada para hablar con la API (FastAPI). La URL sale de VITE_API_URL (.env).
const API_URL = (import.meta.env.VITE_API_URL ?? "http://localhost:8000").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

/**
 * fetch con URL base, JSON automático y errores tipados.
 * Ejemplo: const piezas = await apiClient("/peticiones");
 *          await apiClient("/peticiones", { method: "POST", body: { ... } });
 */
export async function apiClient(path, { method = "GET", body, headers, ...options } = {}) {
  const isFormData = body instanceof FormData;

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      ...(body && !isFormData ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
    body: body && !isFormData ? JSON.stringify(body) : body,
    ...options,
  });

  const data = response.status === 204 ? null : await response.json().catch(() => null);

  if (!response.ok) {
    const detail = typeof data?.detail === "string" ? data.detail : null;
    throw new ApiError(detail ?? `Error ${response.status}`, response.status, data);
  }

  return data;
}
