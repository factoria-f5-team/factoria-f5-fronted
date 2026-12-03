import { NavLink } from "react-router-dom";
import { X } from "lucide-react";
import { Logo } from "../common";
import { adminNav } from "../../config/navigation";

export default function AdminSidebar({ open, onClose, badges = {} }) {
  return (
    <>
      {/* Fondo oscuro (móvil) */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-ink/40 transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        aria-label="Navegación del panel"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-200 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Logo to="/admin" />
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={onClose}
            className="rounded-lg p-2 text-ink hover:bg-surface lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {adminNav.map(({ to, label, icon: Icon, end, badgeKey }) => {
            const count = badgeKey ? badges[badgeKey] : 0;
            return (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    isActive
                      ? "bg-surface font-semibold text-ink"
                      : "font-medium text-gray-600 hover:bg-surface hover:text-ink"
                  }`
                }
              >
                <Icon size={18} aria-hidden="true" />
                <span className="flex-1">{label}</span>
                {count > 0 && (
                  <span className="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-brand px-1.5 text-xs font-semibold text-white">
                    {count}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
