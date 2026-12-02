import { NavLink, Link } from "react-router-dom";

function NavbarLinks({ isMobile = false, onClose }) {
  const linkClass = ({ isActive }) =>
    isActive
      ? "font-semibold text-[#FF4700] underline underline-offset-4"
      : "font-medium text-gray-700 hover:text-[#FF4700] transition-colors";

  if (isMobile) {
    return (
      <div className="flex flex-col gap-4">
        <NavLink to="/" end onClick={onClose} className={linkClass}>
          Inicio
        </NavLink>
        <NavLink to="/request" onClick={onClose} className={linkClass}>
          Pedir pieza
        </NavLink>
        <Link
          to="/admin"
          onClick={onClose}
          className="inline-block w-fit rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-[#111827] hover:bg-gray-100"
        >
          Panel Equipo
        </Link>
      </div>
    );
  }

  return (
    <div className="hidden items-center gap-6 md:flex">
      <NavLink to="/" end className={linkClass}>
        Inicio
      </NavLink>
      <NavLink to="/request" className={linkClass}>
        Pedir pieza
      </NavLink>
      <Link
        to="/admin"
        className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-[#111827] transition-colors hover:bg-gray-100"
      >
        Panel Equipo
      </Link>
    </div>
  );
}

export default NavbarLinks;
