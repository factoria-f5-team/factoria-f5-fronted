import { Link } from "react-router-dom";
import { ROUTES } from "../../constants/routes";

/**
 * Logo de marca.
 * - variant="default": "FACTORÍA [F5]" para cabecera y sidebar (fondo claro).
 * - variant="light": "factoría" con la esquina F5, en blanco, para fondos naranjas (footer).
 */
export default function BrandLogo({ to = ROUTES.home, variant = "default", className = "" }) {
  if (variant === "light") {
    return (
      <Link
        to={to}
        aria-label="Factoría F5 - Inicio"
        className={`relative inline-block pr-10 pt-3 text-white focus-visible:outline-white ${className}`}
      >
        <span className="text-5xl font-extrabold lowercase leading-none tracking-tight">
          factoría
        </span>
        <span
          aria-hidden="true"
          className="absolute right-0 top-0 flex h-9 w-12 items-start justify-end rounded-tr-xl border-r-2 border-t-2 border-white pr-1.5 pt-0.5 text-sm font-bold leading-none"
        >
          F5
        </span>
      </Link>
    );
  }

  return (
    <Link
      to={to}
      aria-label="Factoría F5 - Inicio"
      className={`inline-flex items-center gap-1.5 font-extrabold tracking-tight text-ink ${className}`}
    >
      <span className="text-lg">FACTORÍA</span>
      <span className="rounded-md bg-brand px-1.5 py-0.5 text-sm font-bold text-white">F5</span>
    </Link>
  );
}
