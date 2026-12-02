import { Link } from "react-router-dom";

function AdminTopbar({ isOpen, onToggle }) {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-gray-200 bg-white px-4 py-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium md:hidden"
        >
          Menú
        </button>

        <Link to="/" className="text-sm font-medium text-gray-600 underline hover:text-[#FF4700]">
          Volver al portal público
        </Link>
      </div>

      <p className="text-sm font-semibold text-[#111827]">Equipo de Comunicación</p>
    </header>
  );
}

export default AdminTopbar;
