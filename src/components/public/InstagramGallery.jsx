// Esqueleto de la galería de Instagram: 9 huecos hasta tener las imágenes reales.
const SLOTS = Array.from({ length: 9 }, (_, i) => i);

export default function InstagramGallery() {
  return (
    <section
      aria-label="Galería de Instagram"
      className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
    >
      <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
          F5
        </span>
        @factoriaf5
      </p>
      <div className="grid grid-cols-3 gap-2">
        {SLOTS.map((slot) => (
          <div key={slot} className="aspect-square rounded-md bg-surface" aria-hidden="true" />
        ))}
      </div>
    </section>
  );
}
