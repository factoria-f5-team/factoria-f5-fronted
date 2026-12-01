import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

export function AdminTopbar({ isSidebarOpen, onToggleSidebar, sidebarId }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b p-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-expanded={isSidebarOpen}
          aria-controls={sidebarId}
          className="border px-3 py-1 md:hidden"
        >
          Menú
        </button>

        <Link to={ROUTES.HOME} className="underline">
          Volver al portal público
        </Link>
      </div>

      <p>Equipo de Comunicación</p>
    </header>
  );
}
