import { SOCIAL_LINKS } from "../../constants/socialLinks";

export default function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-3" aria-label="Redes sociales">
      {SOCIAL_LINKS.map(({ label, href }) => (
        <li key={label}>
          <a
            href={href}
            className="inline-flex h-12 items-center justify-center rounded-xl border border-gray-200 bg-white px-5 text-sm font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
