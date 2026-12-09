import { useState, useEffect } from "react";
import { getRequests, getTeamMembers, updateRequest, deleteRequest } from "../services/api";

const typeLabels = {
  poster: "Cartel",
  post: "Post Redes",
  newsletter: "Newsletter",
};

function ReviewRequests() {
  const [requests, setRequests] = useState([]);
  const [members, setMembers] = useState([]);
  const [selectedAssignees, setSelectedAssignees] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  useEffect(() => {
    let active = true;

    Promise.all([getRequests(), getTeamMembers()])
      .then(([requestsData, membersData]) => {
        if (active) {
          setRequests(requestsData.filter((item) => item.status === "pending"));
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

  async function loadRequests() {
    setLoading(true);
    setError("");

    try {
      const [requestsData, membersData] = await Promise.all([getRequests(), getTeamMembers()]);
      setRequests(requestsData.filter((item) => item.status === "pending"));
      setMembers(membersData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAccept(requestId) {
    setError("");
    setActionMessage("");

    const chosenMemberId = selectedAssignees[requestId];
    const payload = chosenMemberId
      ? { status: "accepted", assignee_id: Number(chosenMemberId) }
      : { status: "accepted" };

    try {
      await updateRequest(requestId, payload);
      setRequests((prev) => prev.filter((item) => item.id !== requestId));
      setActionMessage("Petición aceptada y movida a la Lista ToDo.");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleReject(requestId) {
    setError("");
    setActionMessage("");

    try {
      await deleteRequest(requestId);
      setRequests((prev) => prev.filter((item) => item.id !== requestId));
      setActionMessage("Petición rechazada y eliminada.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827]">Revisión de Peticiones</h1>
          <p className="text-sm text-gray-600">
            Revisa las nuevas solicitudes del portal, asigna un responsable y acéptalas o recházalas.
          </p>
        </div>

        <button
          type="button"
          onClick={loadRequests}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-[#111827] hover:bg-gray-100"
        >
          Actualizar lista
        </button>
      </div>

      {actionMessage && (
        <p
          role="status"
          className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-800"
        >
          {actionMessage}
        </p>
      )}

      {loading && (
        <p className="rounded-2xl border border-gray-200 bg-white p-6 text-sm text-gray-500">
          Cargando peticiones pendientes... (en Render puede tardar unos segundos si estaba dormido)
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
            onClick={loadRequests}
            className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
          >
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && requests.length === 0 && (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
          No hay peticiones pendientes de revisión ahora mismo.
        </div>
      )}

      {!loading && !error && requests.length > 0 && (
        <div className="space-y-4">
          {requests.map((req) => (
            <article
              key={req.id}
              className="space-y-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="inline-block rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-semibold text-[#fe4702]">
                    {typeLabels[req.type] || req.type}
                  </span>
                  <h2 className="text-lg font-bold text-[#111827]">{req.title}</h2>
                </div>

                <span className="text-xs font-medium text-gray-500">
                  Fecha límite: <strong className="text-[#111827]">{req.due_date}</strong>
                </span>
              </div>

              <p className="text-sm text-gray-700">{req.briefing}</p>

              <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-gray-500">
                <span>
                  Solicitante: <strong className="text-[#111827]">{req.requester_name}</strong>
                </span>
                <span>Correo: {req.requester_email}</span>
                {req.image_url && (
                  <a
                    href={req.image_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#fe4702] underline"
                  >
                    Ver imagen de referencia →
                  </a>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <label htmlFor={`review-assignee-${req.id}`} className="sr-only">
                  Asignar responsable antes de aceptar {req.title}
                </label>
                <select
                  id={`review-assignee-${req.id}`}
                  value={selectedAssignees[req.id] || ""}
                  onChange={(e) =>
                    setSelectedAssignees((prev) => ({
                      ...prev,
                      [req.id]: e.target.value,
                    }))
                  }
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-medium text-[#111827]"
                >
                  <option value="">Asignar responsable (opcional)</option>
                  {members.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => handleAccept(req.id)}
                  className="rounded-lg bg-[#fe4702] px-4 py-2 text-xs font-semibold text-white hover:bg-orange-600"
                >
                  Aceptar petición
                </button>
                <button
                  type="button"
                  onClick={() => handleReject(req.id)}
                  className="rounded-lg border border-red-300 bg-white px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  Rechazar y eliminar
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default ReviewRequests;
