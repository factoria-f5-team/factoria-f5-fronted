import { Link } from "react-router-dom";

function NavbarLogo({ to = "/", onClose }) {
  return (
    <Link
      to={to}
      onClick={onClose}
      className="inline-flex items-center gap-1.5 text-lg font-extrabold tracking-tight text-[#111827]"
    >
      <span>FACTORÍA</span>
      <span className="rounded bg-[#FF4700] px-1.5 py-0.5 text-sm font-bold text-white">F5</span>
    </Link>
  );
}

export default NavbarLogo;
