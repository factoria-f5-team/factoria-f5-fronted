const ASSET_SKELETON_ITEMS = [
  { id: 'logo', title: 'Logotipo Oficial', category: 'Identidad' },
  { id: 'social-template', title: 'Plantilla Redes', category: 'Social Media' },
  { id: 'style-guide', title: 'Guía de Estilo', category: 'Branding' },
];

export function BrandAssetsSection({ showHeading = true }) {
  const ItemHeading = showHeading ? 'h3' : 'h2';

  return (
    <section className="space-y-3 border p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {showHeading && <h2 className="font-bold">Recursos de Marca</h2>}
        <button type="button" disabled className="border px-3 py-1">
          + Subir recurso
        </button>
      </div>

      <p>
        Espacio reservado para los recursos oficiales de marca (subida y descarga mediante la API
        de FastAPI y Cloudinary).
      </p>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {ASSET_SKELETON_ITEMS.map(({ id, title, category }) => (
          <li key={id} className="border p-4">
            <article className="space-y-1">
              <ItemHeading className="font-bold">{title}</ItemHeading>
              <p>Categoría: {category}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
