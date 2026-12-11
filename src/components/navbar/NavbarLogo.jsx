import { Link } from "react-router-dom";
import factoriaLogoLight from "../../assets/logo/logo-factoria-f5-1.png";
import factoriaLogoDark from "../../assets/logo/Logo-Factoria-F5-blanco-600x274.png";

function NavbarLogo({ to = "/", onClose }) {
  return (
    <Link to={to} onClick={onClose} className="inline-flex items-center">
      <img
        src={factoriaLogoLight}
        alt="Factoría F5"
        width="100"
        height="44"
        className="h-11 w-auto object-contain dark:hidden"
      />
      <img
        src={factoriaLogoDark}
        alt="Factoría F5"
        width="100"
        height="44"
        className="hidden h-11 w-auto object-contain dark:block"
      />
    </Link>
  );
}

export default NavbarLogo;
