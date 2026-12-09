import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import NavbarLogo from "../NavBar/NavbarLogo";
import { getRequests } from "../../services/api";

function AdminSidebar({ isOpen, onClose }) {
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    getRequests()
      .then((data) => {
        const pending = data.filter((item) => item.status === "pending");
        setPendingCount(pending.length);
      })
      .catch(() => {
        // Si la API aún está arrancando, dejamos el contador en 0 sin romper el menú
      });
  }, []);

  const linkClass = ({ isActive }) =>
    isActive
      ? "flex items-center justify-between rounded-lg bg-orange-50 px-3 py-2.5 text-sm font-semibold text-[#fe4702]"
      : "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-[#111827]";

  return (
    <aside
      className={`${
        isOpen ? "block" : "hidden"
      } border-b border-gray-200 bg-white p-5 md:block md:w-64 md:border-r md:border-b-0`}
    >
      <div className="mb-8">
        <NavbarLogo to="/admin" onClose={onClose} />
      </div>

      <nav aria-label="Panel del equipo" className="flex flex-col gap-1.5">
        <NavLink to="/admin" end onClick={onClose} className={linkClass}>
          <span>Resumen</span>
        </NavLink>

        <NavLink to="/admin/assets" onClick={onClose} className={linkClass}>
          <span>Recursos de Marca</span>
        </NavLink>

        <NavLink to="/admin/review" onClick={onClose} className={linkClass}>
          <span>Revisión</span>
          {pendingCount > 0 && (
            <span className="rounded-full bg-[#fe4702] px-2 py-0.5 text-xs font-bold text-white">
              {pendingCount}
            </span>
          )}
        </NavLink>

        <NavLink to="/admin/todo" onClick={onClose} className={linkClass}>
          <span>Lista ToDo</span>
        </NavLink>

        <NavLink to="/admin/team" onClick={onClose} className={linkClass}>
          <span>Equipo</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default AdminSidebar;
