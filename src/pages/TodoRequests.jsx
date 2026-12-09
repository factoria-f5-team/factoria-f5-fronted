import { useState, useEffect } from "react";
import { getRequests, getTeamMembers, updateRequest, deleteRequest } from "../services/api";

const typeBadge = {
  poster: { label: "Cartel", style: "bg-teal-100 text-teal-800" },
  post: { label: "Post Redes", style: "bg-purple-100 text-purple-800" },
  newsletter: { label: "Newsletter", style: "bg-amber-100 text-amber-800" },
};

const statusOptions = [
  { value: "accepted", label: "Aceptada" },
  { value: "not_completed", label: "En progreso / Pendiente" },
  { value: "completed", label: "Completada" },
];

function TodoRequests() {
  const [requests, setRequests] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    Promise.all([getRequests(), getTeamMembers()])
      .then(([requestsData, membersData]) => {
        if (active) {
          setRequests(requestsData.filter((item) => item.status !== "pending"));
          setMembers(membersData);
        }
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function loadTodo() {
    setLoading(true);
    setError("");

    try {
      const [requestsData, membersData] = await Promise.all([getRequests(), getTeamMembers()]);
      setRequests(requestsData.filter((item) => item.status !== "pending"));
      setMembers(membersData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(requestId, newStatus) {
    setError("");

    try {
      const updated = await updateRequest(requestId, { status: newStatus });
      setRequests((prev) => prev.map((item) => (item.id === requestId ? updated : item)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleAssignMember(requestId, memberIdValue) {
    if (!memberIdValue) return;
    setError("");

    try {
      const updated = await updateRequest(requestId, {
        assignee_id: Number(memberIdValue),
      });
      setRequests((prev) => prev.map((item) => (item.id === requestId ? updated : item)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(requestId) {
    setError("");

    try {
      await deleteRequest(requestId);
      setRequests((prev) => prev.filter((item) => item.id !== requestId));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827]">
            Lista ToDo — Peticiones Aceptadas
          </h1>
          <p className="text-sm text-gray-600">
            Gestiona el estado y asigna responsables a las piezas aceptadas.
          </p>
        </div>

        <button
          type="button"
          onClick={loadTodo}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-[#111827] hover:bg-gray-100"
        >
          Actualizar lista
        </button>
      </div>

      {loading && (
        <p className="rounded-2xl border border-gray-200 bg-white p-6 text-sm text-gray-500">
          Cargando Lista ToDo...
        </p>
      )}

      {!loading && error && (
        <div
          role="alert"
          className="space-y-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700"
        >
          <p>{error}</p>
          <button
            type="button"
            onClick={loadTodo}
            className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
          >
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && requests.length === 0 && (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
          No hay peticiones aceptadas en la Lista ToDo todavía.
        </div>
      )}

      {!loading && !error && requests.length > 0 && (
        <ul className="space-y-3">
          {requests.map((req) => {
            const badge = typeBadge[req.type] || {
              label: req.type,
              style: "bg-gray-100 text-gray-700",
            };
            const isCompleted = req.status === "completed";

            return (
              <li
                key={req.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${badge.style}`}
                    >
                      {badge.label}
                    </span>
                    <span className="text-xs text-gray-500">Fecha límite: {req.due_date}</span>
                  </div>

                  <h2
                    className={`text-base font-bold ${
                      isCompleted ? "text-gray-400 line-through" : "text-[#111827]"
                    }`}
                  >
                    {req.title}
                  </h2>
                  <p className="text-xs text-gray-600">{req.briefing}</p>
                  <p className="text-xs text-gray-500">
                    Solicitado por: {req.requester_name} ({req.requester_email})
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {/* Selector de integrante del equipo */}
                  <label htmlFor={`todo-assignee-${req.id}`} className="sr-only">
                    Asignar responsable a {req.title}
                  </label>
                  <select
                    id={`todo-assignee-${req.id}`}
                    value={req.assignee_id ?? ""}
                    onChange={(e) => handleAssignMember(req.id, e.target.value)}
                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-[#111827]"
                  >
                    <option value="" disabled>
                      Sin asignar
                    </option>
                    {members.map((member) => (
                      <option key={member.id} value={member.id}>
                        {member.name}
                      </option>
                    ))}
                  </select>

                  {/* Selector de estado */}
                  <label htmlFor={`status-${req.id}`} className="sr-only">
                    Cambiar estado de {req.title}
                  </label>
                  <select
                    id={`status-${req.id}`}
                    value={req.status}
                    onChange={(e) => handleStatusChange(req.id, e.target.value)}
                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-[#111827]"
                  >
                    {statusOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => handleDelete(req.id)}
                    className="rounded-lg border border-red-300 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                  >
                    Eliminar
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default TodoRequests;
