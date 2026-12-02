import { useState } from "react";
import NavbarLogo from "./NavbarLogo";
import NavbarLinks from "./NavbarLinks";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <nav aria-label="Principal" className="mx-auto max-w-5xl">
        {/* Barra principal */}
        <div className="flex items-center justify-between px-4 py-4">
          <NavbarLogo to="/" onClose={closeMenu} />

          {/* Enlaces en escritorio */}
          <NavbarLinks />

          {/* Botón hamburguesa en móvil */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-label="Abrir menú de navegación"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-gray-300 md:hidden"
          >
            <span className="block h-0.5 w-5 bg-[#111827]"></span>
            <span className="block h-0.5 w-5 bg-[#111827]"></span>
            <span className="block h-0.5 w-5 bg-[#111827]"></span>
          </button>
        </div>

        {/* Menú desplegable en móvil */}
        {isOpen && (
          <div className="border-t border-gray-200 bg-white px-4 py-4 md:hidden">
            <NavbarLinks isMobile={true} onClose={closeMenu} />
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
