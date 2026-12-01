const FEED_PLACEHOLDER_SLOTS = Array.from({ length: 9 }, (_, index) => index + 1);

export function SocialFeedPreview() {
  return (
    <section className="space-y-3 border p-4">
      <h2 className="font-bold">@factoriaf5</h2>
      <p>Espacio reservado para la galería de publicaciones recientes de @factoriaf5.</p>
      <ul className="grid grid-cols-3 gap-2">
        {FEED_PLACEHOLDER_SLOTS.map((slot) => (
          <li key={slot} className="border p-4 text-center">
            Publicación {slot}
          </li>
        ))}
      </ul>
    </section>
  );
}
