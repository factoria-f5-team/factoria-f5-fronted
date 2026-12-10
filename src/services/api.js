// URL base de la API de FastAPI configurada en .env (y en Vercel)
const rawUrl = import.meta.env.VITE_API_URL || "http://localhost:8000";
export const API_URL = rawUrl.replace(/\/+$/, "");

// Traduce errores de FastAPI (404, 409, 422, red) a mensajes claros en español
function getErrorMessage(status, data) {
  if (status === 404) {
    return "No se encontró el elemento solicitado (error 404).";
  }

  if (status === 409) {
    return "Ya existe un registro con esos datos (error 409: correo duplicado).";
  }

  if (status === 422) {
    if (typeof data?.detail === "string") {
      if (data.detail.includes("due_date cannot be in the past")) {
        return "La fecha límite no puede ser anterior a hoy.";
      }
      return `Datos no válidos: ${data.detail}`;
    }

    if (Array.isArray(data?.detail) && data.detail.length > 0) {
      const firstError = data.detail[0];
      return `Revisa los datos del formulario (${firstError.msg || "error 422"}).`;
    }

    return "Algunos datos del formulario no son válidos (error 422).";
  }

  return "Ocurrió un error al comunicarse con el servidor. Inténtalo de nuevo.";
}

// Función base para hacer fetch contra FastAPI (soporta JSON y FormData para archivos)
async function apiFetch(endpoint, options = {}) {
  const isFormData = options.body instanceof FormData;
  const headers = isFormData
    ? { ...options.headers }
    : { "Content-Type": "application/json", ...options.headers };

  let response;

  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      "No se pudo conectar con la API. Si el backend en Render estaba dormido, espera unos segundos y reintenta (también comprueba CORS en FastAPI)."
    );
  }

  // En DELETE 204 No Content no viene cuerpo JSON
  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(getErrorMessage(response.status, data));
  }

  return data;
}

// --- PETICIONES (/requests) ---

export function getRequests() {
  return apiFetch("/requests");
}

// FastAPI espera multipart/form-data (Form + File opcional) para subir imagen a Cloudinary
export function createRequest(formData) {
  return apiFetch("/requests", {
    method: "POST",
    body: formData,
  });
}

export function updateRequest(requestId, changes) {
  return apiFetch(`/requests/${requestId}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
}

export function deleteRequest(requestId) {
  return apiFetch(`/requests/${requestId}`, {
    method: "DELETE",
  });
}

// --- RECURSOS DE MARCA (/assets) ---

export function getAssets() {
  return apiFetch("/assets");
}

// FastAPI espera multipart/form-data (title, category, file) para subir archivo a Cloudinary
export function createAsset(formData) {
  return apiFetch("/assets", {
    method: "POST",
    body: formData,
  });
}

export function deleteAsset(assetId) {
  return apiFetch(`/assets/${assetId}`, {
    method: "DELETE",
  });
}

// --- EQUIPO (/team-members) ---

export function getTeamMembers() {
  return apiFetch("/team-members");
}

export function createTeamMember(memberData) {
  return apiFetch("/team-members", {
    method: "POST",
    body: JSON.stringify(memberData),
  });
}

export function deleteTeamMember(memberId) {
  return apiFetch(`/team-members/${memberId}`, {
    method: "DELETE",
  });
}
