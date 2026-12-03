import { NavLink } from "react-router-dom";

function NavbarLinks({ isMobile = false, onClose }) {
  const linkClass = ({ isActive }) =>
    isActive
      ? "text-sm font-medium uppercase tracking-[2px] text-[#fe4702] underline underline-offset-8"
      : "text-sm font-medium uppercase tracking-[2px] text-[#212934] transition-colors hover:text-[#fe4702]";

  if (isMobile) {
    return (
      <div className="flex flex-col gap-5 py-2">
        <NavLink to="/" end onClick={onClose} className={linkClass}>
          Inicio
        </NavLink>
        <NavLink to="/request" onClick={onClose} className={linkClass}>
          Pedir pieza
        </NavLink>
        <NavLink to="/admin" onClick={onClose} className={linkClass}>
          Panel equipo
        </NavLink>
      </div>
    );
  }

  return (
    <div className="hidden items-center gap-10 md:flex lg:gap-12">
      <NavLink to="/" end className={linkClass}>
        Inicio
      </NavLink>
      <NavLink to="/request" className={linkClass}>
        Pedir pieza
      </NavLink>
      <NavLink to="/admin" className={linkClass}>
        Panel equipo
      </NavLink>
    </div>
  );
}

export default NavbarLinks;
