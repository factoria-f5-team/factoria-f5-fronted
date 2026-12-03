import factoriaLogo from "../../assets/logo/logo-factoria-f5-1.png";

const brandResources = [
  {
    id: "logo",
    title: "Logotipo Oficial",
    category: "Identidad",
  },
  {
    id: "template",
    title: "Plantilla Redes",
    category: "Social Media",
  },
  {
    id: "style-guide",
    title: "Guía de Estilo",
    category: "Branding",
  },
];

function ResourcePreview({ id }) {
  if (id === "logo") {
    return (
      <div className="flex h-28 items-center justify-center rounded-xl border border-gray-200 bg-[#F4F5F7] p-3">
        <img
          src={factoriaLogo}
          alt="Vista previa del logotipo oficial de Factoría F5"
          width="100"
          height="44"
          className="h-9 w-auto object-contain"
        />
      </div>
    );
  }

  if (id === "template") {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl bg-[#111827] p-3"
      >
        <div className="h-16 w-12 rounded-md bg-white/95 shadow"></div>
        <div className="absolute right-0 bottom-0 h-10 w-10 rounded-tl-xl bg-[#fe4702]"></div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="grid h-28 grid-cols-2 gap-2 rounded-xl border border-gray-200 bg-[#F4F5F7] p-2.5"
    >
      <div className="rounded-md bg-[#fe4702]"></div>
      <div className="rounded-md bg-[#111827]"></div>
      <div className="rounded-md border border-gray-200 bg-white"></div>
      <div className="flex items-center justify-center rounded-md bg-white text-lg font-extrabold text-[#111827]">
        Aa
      </div>
    </div>
  );
}

function BrandResources() {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-base font-bold text-[#111827]">Recursos de Marca</h2>
        <span className="text-xs font-medium text-gray-500">Factoría F5</span>
      </div>

      {/* TODO: Cargar recursos oficiales desde GET /assets de FastAPI */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {brandResources.map((resource) => (
          <article
            key={resource.id}
            className="flex flex-col justify-between gap-3 rounded-xl border border-gray-200 bg-white p-3 transition hover:border-[#fe4702]"
          >
            <ResourcePreview id={resource.id} />

            <div className="space-y-1">
              <h3 className="text-sm font-bold text-[#111827]">{resource.title}</h3>
              <span className="inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-medium text-gray-600">
                {resource.category}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default BrandResources;
