import { useState } from "react";
import { createRequest } from "../../services/api";

const pieceTypes = [
  { id: "poster", label: "Cartel" },
  { id: "post", label: "Post Redes" },
  { id: "newsletter", label: "Newsletter" },
];

const inputStyle =
  "min-h-[48px] w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-[#111827] focus:border-[#fe4702] focus:outline-none";

const labelStyle = "block text-sm font-semibold text-[#111827]";

function RequestForm({ initialType = "poster" }) {
  // Un estado por cada campo que espera POST /requests (multipart/form-data)
  const [type, setType] = useState(initialType);
  const [title, setTitle] = useState("");
  const [requesterName, setRequesterName] = useState("");
  const [requesterEmail, setRequesterEmail] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [briefing, setBriefing] = useState("");
  const [file, setFile] = useState(null);

  // Estados de carga, error y envío completado
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  // Fecha mínima de hoy (FastAPI rechaza fechas pasadas con error 422)
  const today = new Date().toISOString().split("T")[0];

  async function handleSubmit(e) {
    e.preventDefault();

    if (
      title.trim() === "" ||
      requesterName.trim() === "" ||
      requesterEmail.trim() === "" ||
      dueDate === "" ||
      briefing.trim() === ""
    ) {
      setError("Por favor, rellena todos los campos obligatorios.");
      return;
    }

    if (!requesterEmail.includes("@") || requesterEmail.trim().length < 5) {
      setError("El correo electrónico no es válido.");
      return;
    }

    if (dueDate < today) {
      setError("La fecha límite no puede ser anterior a hoy.");
      return;
    }

    setError("");
    setIsSending(true);

    // Empaquetamos en FormData porque FastAPI recibe Form(...) y File opcional
    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("type", type);
    formData.append("briefing", briefing.trim());
    formData.append("due_date", dueDate);
    formData.append("requester_name", requesterName.trim());
    formData.append("requester_email", requesterEmail.trim());
    if (file) {
      formData.append("file", file);
    }

    try {
      await createRequest(formData);

      setSent(true);
      setTitle("");
      setRequesterName("");
      setRequesterEmail("");
      setDueDate("");
      setBriefing("");
      setFile(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {sent ? (
        <div role="status" className="space-y-4">
          <p className="text-xl font-bold text-green-700">✓ Petición enviada</p>
          <p className="text-sm text-gray-600">
            Tu petición se ha guardado correctamente en el portal. El equipo de comunicación la
            revisará pronto en la sección de Revisión.
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="rounded-lg bg-[#fe4702] px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
          >
            Enviar otra petición
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          {/* Tipo de pieza (poster | post | newsletter) */}
          <fieldset className="space-y-2">
            <legend className={labelStyle}>Tipo de pieza *</legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {pieceTypes.map((piece) => (
                <div
                  key={piece.id}
                  className={`flex items-center gap-2 rounded-xl border p-3 ${
                    type === piece.id
                      ? "border-[#fe4702] bg-orange-50"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  <input
                    id={`type-${piece.id}`}
                    type="radio"
                    name="type"
                    value={piece.id}
                    checked={type === piece.id}
                    onChange={(e) => setType(e.target.value)}
                    className="h-4 w-4 accent-[#fe4702]"
                  />
                  <label
                    htmlFor={`type-${piece.id}`}
                    className="w-full cursor-pointer text-sm font-medium"
                  >
                    {piece.label}
                  </label>
                </div>
              ))}
            </div>
          </fieldset>

          {/* Título */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="title" className={labelStyle}>
              Título de la pieza *
            </label>
            <input
              id="title"
              type="text"
              maxLength={150}
              placeholder="Ej. Cartel Hackathon Sevilla 2026"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputStyle}
            />
          </div>

          {/* Nombre y Correo */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="requesterName" className={labelStyle}>
                Tu nombre *
              </label>
              <input
                id="requesterName"
                type="text"
                maxLength={120}
                autoComplete="name"
                placeholder="Nombre y apellidos"
                value={requesterName}
                onChange={(e) => setRequesterName(e.target.value)}
                className={inputStyle}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="requesterEmail" className={labelStyle}>
                Correo electrónico *
              </label>
              <input
                id="requesterEmail"
                type="email"
                maxLength={160}
                autoComplete="email"
                placeholder="nombre@factoriaf5.org"
                value={requesterEmail}
                onChange={(e) => setRequesterEmail(e.target.value)}
                className={inputStyle}
              />
            </div>
          </div>

          {/* Fecha límite */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="dueDate" className={labelStyle}>
              Fecha límite deseada *
            </label>
            <input
              id="dueDate"
              type="date"
              min={today}
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className={inputStyle}
            />
          </div>

          {/* Briefing / detalles */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="briefing" className={labelStyle}>
              Briefing y detalles *
            </label>
            <textarea
              id="briefing"
              rows={4}
              placeholder="Cuéntanos qué necesitas comunicar, fechas, textos clave..."
              value={briefing}
              onChange={(e) => setBriefing(e.target.value)}
              className={inputStyle}
            />
          </div>

          {/* Imagen de referencia opcional (subida real a Cloudinary vía FastAPI) */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="file" className={labelStyle}>
              Imagen de referencia (opcional)
            </label>
            <input
              id="file"
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-[#111827] file:mr-3 file:rounded-md file:border-0 file:bg-orange-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#fe4702]"
            />
            {file && <p className="text-xs text-gray-500">Archivo seleccionado: {file.name}</p>}
          </div>

          {/* Mensaje de error */}
          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">
              {error}
            </p>
          )}

          {/* Aviso de arranque lento de Render mientras envía */}
          {isSending && (
            <p role="status" className="text-xs text-gray-500">
              Enviando a la API... Si el servidor en Render estaba dormido, puede tardar unos
              segundos.
            </p>
          )}

          <button
            type="submit"
            disabled={isSending}
            className="min-h-[48px] rounded-lg bg-[#fe4702] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-orange-600 disabled:opacity-60"
          >
            {isSending ? "Enviando petición..." : "Enviar petición"}
          </button>
        </form>
      )}
    </div>
  );
}

export default RequestForm;
