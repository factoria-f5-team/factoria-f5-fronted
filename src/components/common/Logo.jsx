import { Link } from "react-router-dom";

export default function Logo({ to = "/", className = "" }) {
  return (
    <Link
      to={to}
      aria-label="Factoría F5 - Inicio"
      className={`inline-flex items-center gap-1.5 font-extrabold tracking-tight text-ink ${className}`}
    >
      <span className="text-lg">FACTORÍA</span>
      <span className="rounded-md bg-brand px-1.5 py-0.5 text-sm font-bold text-white">
        F5
      </span>
    </Link>
  );
}
