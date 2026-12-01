import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Página no encontrada');

  return (
    <section className="space-y-4 border p-4">
      <h1 className="font-bold">404 — Página no encontrada</h1>
      <p>La ruta que buscas no existe dentro del portal.</p>
      <div className="flex flex-wrap gap-4">
        <Link to={ROUTES.HOME} className="underline">
          Volver al inicio
        </Link>
        <Link to={ROUTES.ADMIN} className="underline">
          Ir al Panel del Equipo
        </Link>
      </div>
    </section>
  );
}
