import { useState, useEffect } from "react";
import { getAssets } from "../../services/api";

const categoryLabels = {
  logo: "Logotipo",
  template: "Plantilla",
  photo: "Fotografía",
  guide: "Guía de Estilo",
};

function BrandResources() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  async function loadAssets() {
    setLoading(true);
    setError("");

    try {
      const data = await getAssets();
      setAssets(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-base font-bold text-[#111827]">Recursos de Marca</h2>
        <span className="text-xs font-medium text-gray-500">Factoría F5</span>
      </div>

      {loading && (
        <p className="py-6 text-center text-sm text-gray-500">
          Cargando recursos... (si Render estaba en reposo, puede tardar unos segundos)
        </p>
      )}

      {!loading && error && (
        <div role="alert" className="space-y-3 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          <p>{error}</p>
          <button
            type="button"
            onClick={loadAssets}
            className="rounded-lg border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
          >
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && assets.length === 0 && (
        <p className="py-6 text-center text-sm text-gray-500">
          Todavía no hay recursos de marca publicados. El equipo puede subirlos desde el Panel
          Equipo.
        </p>
      )}

      {!loading && !error && assets.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {assets.slice(0, 6).map((asset) => (
            <article
              key={asset.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-gray-200 bg-white p-3 transition hover:border-[#fe4702]"
            >
              <div className="flex h-28 items-center justify-center overflow-hidden rounded-lg bg-[#F4F5F7]">
                <img
                  src={asset.file_url}
                  alt={asset.title}
                  loading="lazy"
                  className="h-full w-full object-contain p-2"
                />
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#111827]">{asset.title}</h3>
                <span className="inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-medium text-gray-600">
                  {categoryLabels[asset.category] || asset.category}
                </span>

                <div>
                  <a
                    href={asset.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-semibold text-[#fe4702] hover:underline"
                  >
                    Ver / Descargar →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default BrandResources;
