import { NavLink } from "react-router-dom";
import NavbarLogo from "../NavBar/NavbarLogo";

function AdminSidebar({ isOpen, onClose }) {
  const linkClass = ({ isActive }) =>
    isActive
      ? "block rounded-lg bg-gray-100 px-3 py-2 text-sm font-semibold text-[#111827] underline"
      : "block rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50";

  return (
    <aside
      className={`${
        isOpen ? "block" : "hidden"
      } border-b border-gray-200 bg-white p-4 md:block md:w-64 md:border-r md:border-b-0`}
    >
      <div className="mb-6">
        <NavbarLogo to="/admin" onClose={onClose} />
      </div>

      <nav aria-label="Panel del equipo" className="flex flex-col gap-1">
        <NavLink to="/admin/assets" onClick={onClose} className={linkClass}>
          Recursos de Marca
        </NavLink>
        <NavLink to="/admin/review" onClick={onClose} className={linkClass}>
          Revisión (0)
        </NavLink>
        <NavLink to="/admin/todo" onClick={onClose} className={linkClass}>
          Lista ToDo
        </NavLink>
        <NavLink to="/admin/team" onClick={onClose} className={linkClass}>
          Equipo
        </NavLink>
      </nav>
    </aside>
  );
}

export default AdminSidebar;
