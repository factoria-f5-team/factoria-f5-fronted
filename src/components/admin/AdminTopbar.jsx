import { Link } from "react-router-dom";

function AdminTopbar({ isOpen, onToggle }) {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-gray-200 bg-white px-5 py-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm font-medium md:hidden"
        >
          Menú
        </button>

        <Link
          to="/"
          className="text-sm font-medium text-gray-600 underline underline-offset-4 hover:text-[#fe4702]"
        >
          ← Volver al portal público
        </Link>
      </div>

      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fe4702] text-xs font-bold text-white"
        >
          F5
        </span>
        <span className="hidden text-sm font-semibold text-[#111827] sm:inline">
          Equipo de Comunicación
        </span>
      </div>
    </header>
  );
}

export default AdminTopbar;
