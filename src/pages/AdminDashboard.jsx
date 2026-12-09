import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getRequests, getAssets, getTeamMembers, updateRequest } from "../services/api";

const typeBadge = {
  poster: { label: "Cartel", style: "bg-teal-100 text-teal-800" },
  post: { label: "Post", style: "bg-purple-100 text-purple-800" },
  newsletter: { label: "Newsletter", style: "bg-amber-100 text-amber-800" },
};

const categoryLabels = {
  logo: "Logotipo",
  template: "Plantilla",
  photo: "Fotografía",
  guide: "Guía de Estilo",
};

function AdminDashboard() {
  const [requests, setRequests] = useState([]);
  const [assets, setAssets] = useState([]);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    Promise.all([getRequests(), getAssets(), getTeamMembers()])
      .then(([requestsData, assetsData, membersData]) => {
        if (active) {
          setRequests(requestsData);
          setAssets(assetsData);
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

  async function loadDashboard() {
    setLoading(true);
    setError("");

    try {
      const [requestsData, assetsData, membersData] = await Promise.all([
        getRequests(),
        getAssets(),
        getTeamMembers(),
      ]);
      setRequests(requestsData);
      setAssets(assetsData);
      setMembers(membersData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleToggleDone(request) {
    const nextStatus = request.status === "completed" ? "accepted" : "completed";
    setError("");

    try {
      const updated = await updateRequest(request.id, { status: nextStatus });
      setRequests((prev) => prev.map((item) => (item.id === request.id ? updated : item)));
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

  const todoRequests = requests.filter((item) => item.status !== "pending");
  const pendingCount = requests.filter((item) => item.status === "pending").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-[#111827]">Panel del Equipo</h1>

        {pendingCount > 0 && (
          <Link
            to="/admin/review"
            className="rounded-lg bg-orange-50 px-3 py-1.5 text-xs font-semibold text-[#fe4702] hover:bg-orange-100"
          >
            Tienes {pendingCount} peticiones pendientes de revisión →
          </Link>
        )}
      </div>

      {loading && (
        <p className="rounded-2xl border border-gray-200 bg-white p-6 text-sm text-gray-500">
          Cargando datos del panel... (si el backend en Render estaba dormido, puede tardar unos
          segundos)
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
            onClick={loadDashboard}
            className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
          >
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          {/* Bloque 1: Lista ToDo — Peticiones Aceptadas */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[#111827]">
                Lista ToDo — Peticiones Aceptadas
              </h2>
              <Link to="/admin/todo" className="text-xs font-semibold text-[#fe4702] hover:underline">
                Ver todas →
              </Link>
            </div>

            {todoRequests.length === 0 ? (
              <p className="py-4 text-sm text-gray-500">
                No hay peticiones aceptadas todavía. Acepta nuevas peticiones en la sección de{" "}
                <Link to="/admin/review" className="font-semibold text-[#fe4702] underline">
                  Revisión
                </Link>
                .
              </p>
            ) : (
              <ul className="divide-y divide-gray-100">
                {todoRequests.slice(0, 5).map((req) => {
                  const badge = typeBadge[req.type] || {
                    label: req.type,
                    style: "bg-gray-100 text-gray-700",
                  };
                  const isDone = req.status === "completed";

                  return (
                    <li
                      key={req.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <input
                          id={`dash-todo-${req.id}`}
                          type="checkbox"
                          checked={isDone}
                          onChange={() => handleToggleDone(req)}
                          className="h-4 w-4 accent-[#fe4702]"
                        />
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${badge.style}`}
                        >
                          {badge.label}
                        </span>
                        <label
                          htmlFor={`dash-todo-${req.id}`}
                          className={`cursor-pointer text-sm font-semibold ${
                            isDone ? "text-gray-400 line-through" : "text-[#111827]"
                          }`}
                        >
                          {req.title}
                        </label>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                        <span>Fecha: {req.due_date}</span>

                        <label htmlFor={`dash-assignee-${req.id}`} className="sr-only">
                          Asignar responsable a {req.title}
                        </label>
                        <select
                          id={`dash-assignee-${req.id}`}
                          value={req.assignee_id ?? ""}
                          onChange={(e) => handleAssignMember(req.id, e.target.value)}
                          className="rounded-lg border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-[#111827]"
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
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* Bloque 2: Recursos de Marca */}
          <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-[#111827]">Recursos de Marca</h2>
              <Link
                to="/admin/assets"
                className="rounded-lg bg-[#fe4702] px-4 py-2 text-xs font-semibold text-white hover:bg-orange-600"
              >
                + Subir recurso
              </Link>
            </div>

            {assets.length === 0 ? (
              <p className="py-4 text-sm text-gray-500">
                Todavía no hay recursos de marca subidos.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {assets.slice(0, 3).map((asset) => (
                  <article
                    key={asset.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-gray-200 p-3"
                  >
                    <div className="flex h-28 items-center justify-center overflow-hidden rounded-lg bg-[#F4F5F7]">
                      <img
                        src={asset.file_url}
                        alt={asset.title}
                        loading="lazy"
                        className="h-full w-full object-contain p-2"
                      />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#111827]">{asset.title}</h3>
                      <span className="mt-1 inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-xs text-gray-600">
                        {categoryLabels[asset.category] || asset.category}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

export default AdminDashboard;
