import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button, Container, Logo } from "../common";
import { publicNav } from "../../config/navigation";

const linkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors hover:text-brand ${
    isActive ? "text-brand" : "text-ink"
  }`;

export default function PublicHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Logo />

        {/* Navegación escritorio */}
        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {publicNav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button to="/admin" variant="outline" className="hidden md:inline-flex">
            Panel Equipo
          </Button>

          {/* Botón hamburguesa (móvil) */}
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg p-2 text-ink hover:bg-surface md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>

      {/* Menú móvil */}
      {open && (
        <nav
          aria-label="Principal móvil"
          className="border-t border-gray-200 bg-white md:hidden"
        >
          <Container className="flex flex-col gap-1 py-3">
            {publicNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive ? "bg-surface text-brand" : "text-ink hover:bg-surface"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Button to="/admin" variant="outline" className="mt-2">
              Panel Equipo
            </Button>
          </Container>
        </nav>
      )}
    </header>
  );
}
