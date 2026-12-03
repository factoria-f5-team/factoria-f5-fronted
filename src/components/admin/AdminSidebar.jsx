import { NavLink } from "react-router-dom";
import { ClipboardList, EyeOff, LayoutGrid, Users, X } from "lucide-react";
import BrandLogo from "../common/BrandLogo";
import { ROUTES } from "../../constants/routes";

const NAV_ITEMS = [
  { to: ROUTES.admin.brandAssets, label: "Recursos de Marca", icon: LayoutGrid },
  { to: ROUTES.admin.review, label: "Revisión", icon: EyeOff, badgeKey: "review" },
  { to: ROUTES.admin.todo, label: "Lista ToDo", icon: ClipboardList },
  { to: ROUTES.admin.team, label: "Equipo", icon: Users },
];

/**
 * Menú lateral del panel. En pantallas lg+ está fijo; en móvil es un drawer
 * controlado con `open` / `onClose`. `badges` = { [badgeKey]: número }.
 */
export default function AdminSidebar({ open, onClose, badges = {} }) {
  return (
    <>
      {/* Fondo oscuro (solo móvil) */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-ink/40 transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        id="menu-admin"
        aria-label="Navegación del panel"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-200 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <BrandLogo to={ROUTES.admin.root} />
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
          {NAV_ITEMS.map(({ to, label, icon: Icon, badgeKey }) => {
            const count = badgeKey ? badges[badgeKey] : 0;
            return (
              <NavLink
                key={to}
                to={to}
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
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-xs font-semibold text-white">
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
