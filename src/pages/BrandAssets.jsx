import { useState, useEffect } from "react";
import { getAssets, createAsset, deleteAsset } from "../services/api";

const assetCategories = [
  { value: "logo", label: "Logotipo" },
  { value: "template", label: "Plantilla" },
  { value: "photo", label: "Fotografía" },
  { value: "guide", label: "Guía de Estilo" },
];

const inputStyle =
  "min-h-[44px] w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-[#111827] focus:border-[#fe4702] focus:outline-none";

function BrandAssets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Campos del formulario según POST /assets (multipart/form-data: title, category, file)
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("logo");
  const [file, setFile] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let active = true;

    getAssets()
      .then((data) => {
        if (active) setAssets(data);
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

    if (title.trim() === "" || !file) {
      setError("Escribe el título y selecciona un archivo para subir.");
      return;
    }

    setError("");
    setIsSaving(true);

    const formData = new FormData();
    formData.append("title", title.trim());
    formData.append("category", category);
    formData.append("file", file);

    try {
      const created = await createAsset(formData);

      setAssets((prev) => [created, ...prev]);
      setTitle("");
      setCategory("logo");
      setFile(null);
      setShowForm(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(assetId) {
    setError("");

    try {
      await deleteAsset(assetId);
      setAssets((prev) => prev.filter((item) => item.id !== assetId));
    } catch (err) {
      setError(err.message);
    }
  }

  function getCategoryLabel(value) {
    const found = assetCategories.find((item) => item.value === value);
    return found ? found.label : value;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111827]">Recursos de Marca</h1>
          <p className="text-sm text-gray-600">
            Administra logotipos, plantillas, fotos y guías oficiales de Factoría F5.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="rounded-lg bg-[#fe4702] px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
        >
          {showForm ? "Cerrar formulario" : "+ Subir recurso"}
        </button>
      </div>

      {/* Formulario para subir un recurso a Cloudinary vía FastAPI (POST /assets) */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
        >
          <h2 className="text-base font-bold text-[#111827]">Nuevo recurso de marca</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label htmlFor="asset-title" className="block text-xs font-semibold text-[#111827]">
                Título *
              </label>
              <input
                id="asset-title"
                type="text"
                maxLength={120}
                placeholder="Ej. Logotipo Oficial Naranja"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={inputStyle}
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="asset-category"
                className="block text-xs font-semibold text-[#111827]"
              >
                Categoría *
              </label>
              <select
                id="asset-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={inputStyle}
              >
                {assetCategories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="asset-file" className="block text-xs font-semibold text-[#111827]">
              Archivo (imagen o PDF, se sube a Cloudinary) *
            </label>
            <input
              id="asset-file"
              type="file"
              accept="image/*,.pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-[#111827] file:mr-3 file:rounded-md file:border-0 file:bg-orange-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-[#fe4702]"
            />
            {file && <p className="text-xs text-gray-500">Archivo seleccionado: {file.name}</p>}
          </div>

          <button
            type="submit"
            disabled={isSaving}
            className="rounded-lg bg-[#fe4702] px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
          >
            {isSaving ? "Subiendo a Cloudinary..." : "Guardar recurso"}
          </button>
        </form>
      )}

      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading && (
        <p className="rounded-2xl border border-gray-200 bg-white p-6 text-sm text-gray-500">
          Cargando recursos de marca...
        </p>
      )}

      {!loading && assets.length === 0 && !error && (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
          Todavía no hay recursos guardados. Pulsa &quot;+ Subir recurso&quot; para añadir el
          primero.
        </div>
      )}

      {!loading && assets.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {assets.map((asset) => (
            <article
              key={asset.id}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
            >
              <div className="flex h-36 items-center justify-center overflow-hidden rounded-xl bg-[#F4F5F7]">
                <img
                  src={asset.file_url}
                  alt={asset.title}
                  loading="lazy"
                  className="h-full w-full object-contain p-2"
                />
              </div>

              <div className="space-y-1">
                <h2 className="text-base font-bold text-[#111827]">{asset.title}</h2>
                <span className="inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                  {getCategoryLabel(asset.category)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2">
                <a
                  href={asset.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#fe4702] hover:underline"
                >
                  Abrir / Descargar →
                </a>

                <button
                  type="button"
                  onClick={() => handleDelete(asset.id)}
                  className="text-xs font-semibold text-red-600 hover:underline"
                >
                  Eliminar
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default BrandAssets;
