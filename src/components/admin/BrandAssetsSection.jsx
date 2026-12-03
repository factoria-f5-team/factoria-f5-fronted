import { Plus } from "lucide-react";

// TODO: sustituir por los recursos reales que devuelva la API.
const SAMPLE_ASSETS = [
  { id: 1, name: "Logotipo Oficial", tag: "Identidad" },
  { id: 2, name: "Plantilla Redes", tag: "Social Media" },
  { id: 3, name: "Guía de Estilo", tag: "Branding" },
];

export default function BrandAssetsSection() {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      <header className="flex items-center justify-between gap-3 px-5 pt-5 sm:px-6 sm:pt-6">
        <h2 className="text-lg font-bold text-ink">Recursos de Marca</h2>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          <Plus size={16} aria-hidden="true" />
          Subir recurso
        </button>
      </header>

      <ul className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
        {SAMPLE_ASSETS.map(({ id, name, tag }) => (
          <li key={id} className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
            <div className="mb-3 aspect-[4/3] rounded-lg bg-surface" aria-hidden="true" />
            <h3 className="font-semibold text-ink">{name}</h3>
            <span className="mt-2 inline-flex rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
              {tag}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
