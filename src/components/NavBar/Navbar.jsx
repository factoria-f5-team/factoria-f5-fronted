import { useState } from "react";
import NavbarLogo from "./NavbarLogo";
import NavbarLinks from "./NavbarLinks";
import linkedinIcon from "../../assets/social-networks-logo/linkedin-in-brands-solid-full.svg";
import xIcon from "../../assets/social-networks-logo/x-twitter-brands-solid-full.svg";
import instagramIcon from "../../assets/social-networks-logo/instagram-brands-solid-full.svg";
import youtubeIcon from "../../assets/social-networks-logo/youtube-brands-solid-full.svg";
import facebookIcon from "../../assets/social-networks-logo/facebook-f-brands-solid-full.svg";

const topSocialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/school/factoriaf5/", icon: linkedinIcon },
  { name: "X", href: "https://x.com/factoriaf5", icon: xIcon },
  { name: "Instagram", href: "https://www.instagram.com/factoria_f5/", icon: instagramIcon },
  { name: "YouTube", href: "https://www.youtube.com/@FactoriaF5", icon: youtubeIcon },
  { name: "Facebook", href: "https://www.facebook.com/factoriaf5/", icon: facebookIcon },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_1px_0_rgba(0,0,0,0.06)]">
      {/* Barra superior estilo factoriaf5.org (fondo blanco → iconos negros) */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 pt-3 text-xs text-[#4a4e57]">
        <span className="font-medium tracking-wide">ES · Portal Interno</span>

        <div className="flex items-center gap-4">
          {topSocialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.name} de Factoría F5`}
              className="inline-flex items-center justify-center p-1 transition-opacity hover:opacity-70"
            >
              <img src={social.icon} alt="" width="16" height="16" className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      {/* Barra principal de navegación */}
      <nav aria-label="Principal" className="mx-auto max-w-6xl px-6">
        <div className="flex h-20 items-center justify-between">
          {/* Logo a la izquierda */}
          <NavbarLogo to="/" onClose={closeMenu} />

          {/* Pestañas a la derecha en escritorio */}
          <NavbarLinks />

          {/* Botón hamburguesa limpio en móvil (3 líneas negras, igual que factoriaf5.org) */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-label="Abrir menú de navegación"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className={`block h-0.5 w-7 bg-[#020100] transition-all duration-200 ${
                isOpen ? "translate-y-2 rotate-45" : ""
              }`}
            ></span>
            <span
              className={`block h-0.5 w-7 bg-[#020100] transition-opacity duration-200 ${
                isOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`block h-0.5 w-7 bg-[#020100] transition-all duration-200 ${
                isOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            ></span>
          </button>
        </div>

        {/* Menú desplegable en móvil */}
        {isOpen && (
          <div className="border-t border-gray-100 bg-white pb-5 pt-3 md:hidden">
            <NavbarLinks isMobile={true} onClose={closeMenu} />
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
