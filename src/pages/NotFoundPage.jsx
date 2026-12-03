import { Link } from "react-router-dom";
import { ROUTES } from "../constants/routes";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function NotFoundPage() {
  useDocumentTitle("Página no encontrada");

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center px-4 py-20 text-center">
      <p className="text-5xl font-extrabold text-brand">404</p>
      <h1 className="mt-4 text-2xl font-bold text-ink">Página no encontrada</h1>
      <p className="mt-2 text-gray-600">La dirección que buscas no existe o se ha movido.</p>
      <Link
        to={ROUTES.home}
        className="mt-6 inline-flex items-center justify-center rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
