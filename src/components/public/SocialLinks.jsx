const SOCIAL_CHANNELS = [
  { name: 'Instagram', href: 'https://www.instagram.com/factoriaf5/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/school/factoriaf5/' },
  { name: 'X', href: 'https://x.com/factoriaf5' },
  { name: 'YouTube', href: 'https://www.youtube.com/@FactoriaF5' },
];

export function SocialLinks() {
  return (
    <section className="space-y-3 border p-4">
      <h2 className="font-bold">Redes sociales</h2>
      <nav aria-label="Redes sociales de Factoría F5">
        <ul className="flex flex-wrap gap-3">
          {SOCIAL_CHANNELS.map(({ name, href }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border px-3 py-1 underline"
              >
                {name}
                <span className="sr-only"> de Factoría F5 (se abre en una nueva pestaña)</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
