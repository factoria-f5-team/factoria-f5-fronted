import { Link } from "react-router-dom";
import factoriaLogo from "../../assets/logo/logo-factoria-f5-1.png";

function NavbarLogo({ to = "/", onClose }) {
  return (
    <Link to={to} onClick={onClose} className="inline-flex items-center">
      <img
        src={factoriaLogo}
        alt="Factoría F5"
        width="100"
        height="44"
        className="h-11 w-auto object-contain"
      />
    </Link>
  );
}

export default NavbarLogo;
