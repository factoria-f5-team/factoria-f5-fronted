import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import SkipLink from "../components/common/SkipLink";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminTopbar from "../components/admin/AdminTopbar";

// TODO: sustituir por el dato real de la API (peticiones pendientes de revisión)
const PENDING_REVIEW = 3;

/** Estructura del panel de equipo: sidebar, barra superior y contenido. */
export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  // Cierra el menú lateral (móvil) al cambiar de página
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  // Cierra el menú lateral con Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-surface">
      <SkipLink />
      <AdminSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        badges={{ review: PENDING_REVIEW }}
      />

      <div className="lg:pl-64">
        <AdminTopbar onMenuClick={() => setSidebarOpen(true)} />
        <main
          id="contenido-principal"
          tabIndex={-1}
          className="mx-auto w-full max-w-6xl space-y-6 p-4 focus:outline-none sm:p-6"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
