import { useState } from "react";

const pieceTypes = [
  { id: "poster", label: "Cartel" },
  { id: "post", label: "Post Redes" },
  { id: "newsletter", label: "Newsletter" },
];

// Estilos compartidos por los campos del formulario
const inputStyle =
  "min-h-[48px] w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-base text-[#111827] focus:border-[#FF4700] focus:outline-none";

const labelStyle = "block text-sm font-semibold text-[#111827]";

function RequestForm({ initialType = "poster" }) {
  // Un estado por cada campo (fácil de leer y mantener)
  const [pieceType, setPieceType] = useState(initialType);
  const [title, setTitle] = useState("");
  const [requesterName, setRequesterName] = useState("");
  const [requesterEmail, setRequesterEmail] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [description, setDescription] = useState("");
  const [referenceUrl, setReferenceUrl] = useState("");

  // Estado para el mensaje de error y para saber si ya se envió
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault(); // evita que la página se recargue

    // Comprobamos los campos obligatorios
    if (
      title.trim() === "" ||
      requesterName.trim() === "" ||
      requesterEmail.trim() === "" ||
      dueDate === "" ||
      description.trim() === ""
    ) {
      setError("Por favor, rellena todos los campos obligatorios.");
      return;
    }

    if (!requesterEmail.includes("@")) {
      setError("El correo electrónico no es válido.");
      return;
    }

    // TODO: Aquí haremos el fetch POST a la API de FastAPI (API_URL + "/requests")
    console.log({
      pieceType,
      title,
      requesterName,
      requesterEmail,
      dueDate,
      description,
      referenceUrl,
    });

    // Limpiamos el formulario y mostramos confirmación
    setError("");
    setSent(true);
    setTitle("");
    setRequesterName("");
    setRequesterEmail("");
    setDueDate("");
    setDescription("");
    setReferenceUrl("");
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {sent ? (
        <div role="status" className="space-y-4">
          <p className="text-xl font-bold text-green-700">✓ Petición enviada</p>
          <p className="text-sm text-gray-600">
            Gracias. El equipo de comunicación revisará tu petición lo antes posible.
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="rounded-lg bg-[#FF4700] px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
          >
            Enviar otra petición
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          {/* Tipo de pieza */}
          <fieldset className="space-y-2">
            <legend className={labelStyle}>Tipo de pieza *</legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {pieceTypes.map((piece) => (
                <div
                  key={piece.id}
                  className={`flex items-center gap-2 rounded-xl border p-3 ${
                    pieceType === piece.id
                      ? "border-[#FF4700] bg-orange-50"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  <input
                    id={`type-${piece.id}`}
                    type="radio"
                    name="pieceType"
                    value={piece.id}
                    checked={pieceType === piece.id}
                    onChange={(e) => setPieceType(e.target.value)}
                    className="h-4 w-4 accent-[#FF4700]"
                  />
                  <label htmlFor={`type-${piece.id}`} className="w-full cursor-pointer text-sm font-medium">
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
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className={inputStyle}
            />
          </div>

          {/* Descripción */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="description" className={labelStyle}>
              Descripción y detalles *
            </label>
            <textarea
              id="description"
              rows={4}
              placeholder="Cuéntanos qué necesitas comunicar..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={inputStyle}
            />
          </div>

          {/* Enlace opcional */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="referenceUrl" className={labelStyle}>
              Enlace de referencia (opcional)
            </label>
            <input
              id="referenceUrl"
              type="url"
              placeholder="https://drive.google.com/..."
              value={referenceUrl}
              onChange={(e) => setReferenceUrl(e.target.value)}
              className={inputStyle}
            />
          </div>

          {/* Mensaje de error si falta algún campo */}
          {error && (
            <p role="alert" className="text-sm font-medium text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="min-h-[48px] rounded-lg bg-[#FF4700] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-orange-600"
          >
            Enviar petición
          </button>
        </form>
      )}
    </div>
  );
}

export default RequestForm;
