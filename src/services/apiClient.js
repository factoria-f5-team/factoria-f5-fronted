// Base URL loaded from .env (see .env.example).
// All backend communication goes exclusively through the FastAPI REST API.
export const API_BASE_URL = import.meta.env.VITE_API_URL || '';

// TODO (API integration step): Implement fetch wrapper and centralized
// handling for HTTP errors (404, 409, 422) and Render cold-start timeouts.
