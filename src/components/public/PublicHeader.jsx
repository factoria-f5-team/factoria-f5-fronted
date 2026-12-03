import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import BrandLogo from "../common/BrandLogo";
import { ROUTES } from "../../constants/routes";

const NAV_ITEMS = [
  { to: ROUTES.home, label: "Inicio", end: true },
  { to: ROUTES.newRequest, label: "Pedir pieza" },
];

const outlineButton =
  "inline-flex items-center justify-center rounded-lg border border-ink bg-white px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-surface";

export default function PublicHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Cierra el menú móvil al cambiar de ruta
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Navegación escritorio */}
        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-brand ${
                  isActive ? "text-brand" : "text-ink"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to={ROUTES.admin.root} className={`${outlineButton} hidden md:inline-flex`}>
            Panel Equipo
          </Link>

          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg p-2 text-ink hover:bg-surface md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {open && (
        <nav id="menu-movil" aria-label="Principal móvil" className="border-t border-gray-200 bg-white md:hidden">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
            {NAV_ITEMS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive ? "bg-surface text-brand" : "text-ink hover:bg-surface"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
            <Link to={ROUTES.admin.root} className={`${outlineButton} mt-2`}>
              Panel Equipo
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
