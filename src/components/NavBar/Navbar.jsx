import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import NavbarLogo from "./NavbarLogo";
import NavbarLinks from "./NavbarLinks";
import LanguageSwitcher from "../common/LanguageSwitcher";
import ThemeToggle from "../common/ThemeToggle";
import { useLanguage } from "../../context/LanguageContext";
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
  const headerRef = useRef(null);
  const { t } = useLanguage();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(headerRef.current, {
          y: -16,
          opacity: 0,
          duration: 0.45,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: headerRef }
  );

  useGSAP(
    () => {
      if (!isOpen) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".gsap-mobile-menu", {
          y: -10,
          opacity: 0,
          duration: 0.25,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: headerRef, dependencies: [isOpen] }
  );

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-white shadow-[0_1px_0_rgba(0,0,0,0.06)] dark:bg-[#161b26] dark:shadow-[0_1px_0_rgba(255,255,255,0.08)]"
    >
      {/* Barra superior con selector ES / CA / EN (igual que factoriaf5.org) y redes */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-6 pt-3 text-xs text-[#4a4e57] dark:text-gray-300">
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <ThemeToggle />
          <span className="hidden font-medium tracking-wide sm:inline">· {t.nav.portalTag}</span>
        </div>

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
              <img
                src={social.icon}
                alt=""
                width="16"
                height="16"
                className="h-4 w-4 dark:brightness-0 dark:invert"
              />
            </a>
          ))}
        </div>
      </div>

      {/* Barra principal de navegación */}
      <nav aria-label="Principal" className="mx-auto max-w-6xl px-6">
        <div className="flex h-20 items-center justify-between">
          <NavbarLogo to="/" onClose={closeMenu} />

          <NavbarLinks />

          <button
            type="button"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-label={t.nav.openMenu}
            className="no-glow flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className={`block h-0.5 w-7 bg-[#020100] transition-all duration-200 dark:bg-white ${
                isOpen ? "translate-y-2 rotate-45" : ""
              }`}
            ></span>
            <span
              className={`block h-0.5 w-7 bg-[#020100] transition-opacity duration-200 dark:bg-white ${
                isOpen ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`block h-0.5 w-7 bg-[#020100] transition-all duration-200 dark:bg-white ${
                isOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            ></span>
          </button>
        </div>

        {isOpen && (
          <div className="gsap-mobile-menu border-t border-gray-100 bg-white pb-5 pt-3 dark:border-gray-800 dark:bg-[#161b26] md:hidden">
            <NavbarLinks isMobile={true} onClose={closeMenu} />
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
