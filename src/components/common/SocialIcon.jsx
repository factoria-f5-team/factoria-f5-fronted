// Iconos de redes dibujados a mano (lucide-react ya no incluye iconos de marcas).
const ICONS = {
  LinkedIn: (
    <>
      <circle cx="5.5" cy="5.5" r="2" />
      <rect x="3.7" y="9" width="3.6" height="11.5" />
      <path d="M10 9h3.5v1.6c.5-1 1.8-1.9 3.4-1.9 3.1 0 3.6 2.1 3.6 4.7v6.1h-3.7v-5.4c0-1.3 0-2.7-1.6-2.7s-1.8 1.2-1.8 2.6v5.5H10z" />
    </>
  ),
  X: (
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  ),
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </g>
  ),
  YouTube: (
    <path
      fillRule="evenodd"
      d="M2 9a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4zM10 9v6l5.2-3z"
    />
  ),
};

/** Icono decorativo de una red social. `name` = LinkedIn | X | Instagram | YouTube. */
export default function SocialIcon({ name, size = 22 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name]}
    </svg>
  );
}
