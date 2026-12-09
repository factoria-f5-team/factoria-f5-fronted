import { useState, useEffect } from "react";
import { getTeamMembers, createTeamMember, deleteTeamMember } from "../services/api";

const inputStyle =
  "min-h-[44px] w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-[#111827] focus:border-[#fe4702] focus:outline-none";

function Team() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Campos según TeamMemberCreate de FastAPI
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let active = true;

    getTeamMembers()
      .then((data) => {
        if (active) setMembers(data);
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

  async function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === "" || email.trim() === "" || role.trim() === "") {
      setError("Rellena nombre, correo y rol del integrante.");
      return;
    }

    setError("");
    setIsSaving(true);

    try {
      const created = await createTeamMember({
        name: name.trim(),
        email: email.trim(),
        role: role.trim(),
      });
      setMembers((prev) => [...prev, created]);
      setName("");
      setEmail("");
      setRole("");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(memberId) {
    setError("");

    try {
      await deleteTeamMember(memberId);
      setMembers((prev) => prev.filter((item) => item.id !== memberId));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111827]">Equipo de Comunicación</h1>
        <p className="text-sm text-gray-600">
          Gestiona los integrantes ficticios del equipo que atienden las peticiones.
        </p>
      </div>

      {/* Formulario para añadir integrante (POST /team-members) */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
      >
        <h2 className="text-base font-bold text-[#111827]">Añadir integrante</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-1">
            <label htmlFor="member-name" className="block text-xs font-semibold text-[#111827]">
              Nombre *
            </label>
            <input
              id="member-name"
              type="text"
              maxLength={120}
              placeholder="Ej. Lucía Martínez"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputStyle}
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="member-email" className="block text-xs font-semibold text-[#111827]">
              Correo *
            </label>
            <input
              id="member-email"
              type="email"
              placeholder="lucia@factoriaf5.org"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputStyle}
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="member-role" className="block text-xs font-semibold text-[#111827]">
              Rol *
            </label>
            <input
              id="member-role"
              type="text"
              maxLength={80}
              placeholder="Ej. Diseñadora Gráfica"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className={inputStyle}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="rounded-lg bg-[#fe4702] px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
        >
          {isSaving ? "Añadiendo..." : "Añadir integrante"}
        </button>
      </form>

      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading && (
        <p className="rounded-2xl border border-gray-200 bg-white p-6 text-sm text-gray-500">
          Cargando equipo...
        </p>
      )}

      {!loading && members.length === 0 && !error && (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
          Todavía no hay integrantes registrados en el equipo.
        </div>
      )}

      {!loading && members.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <article
              key={member.id}
              className="flex items-start justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
            >
              <div className="space-y-1">
                <h2 className="text-base font-bold text-[#111827]">{member.name}</h2>
                <p className="text-xs font-medium text-[#fe4702]">{member.role}</p>
                <p className="text-xs text-gray-500">{member.email}</p>
              </div>

              <button
                type="button"
                onClick={() => handleDelete(member.id)}
                className="text-xs font-semibold text-red-600 hover:underline"
              >
                Eliminar
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default Team;
