import { Link } from "react-router-dom";
import logoFooter from "../../assets/logo/logo-footer.png";
import linkedinIcon from "../../assets/social-networks-logo/linkedin-in-brands-solid-full.svg";
import xIcon from "../../assets/social-networks-logo/x-twitter-brands-solid-full.svg";
import instagramIcon from "../../assets/social-networks-logo/instagram-brands-solid-full.svg";
import youtubeIcon from "../../assets/social-networks-logo/youtube-brands-solid-full.svg";
import facebookIcon from "../../assets/social-networks-logo/facebook-f-brands-solid-full.svg";

const TRAINING_URL = "https://factoriaf5.org/formaciones/";
const COLLABORATE_URL = "https://factoriaf5.org/empresas/";

const footerSocialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/school/factoriaf5/", icon: linkedinIcon },
  { name: "X", href: "https://x.com/factoriaf5", icon: xIcon },
  { name: "Instagram", href: "https://www.instagram.com/factoria_f5/", icon: instagramIcon },
  { name: "YouTube", href: "https://www.youtube.com/@FactoriaF5", icon: youtubeIcon },
  { name: "Facebook", href: "https://www.facebook.com/factoriaf5/", icon: facebookIcon },
];

const legalLinks = [
  { label: "Política de Privacidad", href: "https://factoriaf5.org/politica-de-privacidad/" },
  { label: "Política de Cookies", href: "https://factoriaf5.org/politica-de-cookies/" },
  { label: "Contacto", href: "https://factoriaf5.org/contacto/" },
  { label: "Transparencia", href: "https://factoriaf5.org/transparencia/" },
];

// Foco blanco: el naranja de marca no se vería sobre el fondo naranja
const linkClass = "underline-offset-4 hover:underline focus-visible:outline-white";

function Footer() {
  return (
    <footer className="bg-[#fe4702] text-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Logo oficial blanco centrado */}
        <div className="flex justify-center">
          <Link to="/" className="inline-flex rounded-md focus-visible:outline-white">
            <img
              src={logoFooter}
              alt="Factoría F5"
              width="120"
              height="53"
              className="h-12 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Hashtag y enlaces principales */}
        <div className="mt-10 grid items-end gap-6 text-center lg:grid-cols-[1fr_auto_1fr]">
          <p className="break-words text-xl font-extrabold uppercase tracking-tight sm:text-3xl lg:order-2">
            #ImpulsamosTalentoDigital
          </p>

          <p className="text-lg lg:order-1 lg:text-left">
            <a
              href={TRAINING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Ver todas nuestras <strong className="font-semibold">Formaciones</strong>
            </a>
          </p>

          <p className="text-lg lg:order-3 lg:text-right">
            <a
              href={COLLABORATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Soy <strong className="font-semibold">Empresa</strong> y quiero colaborar
            </a>
          </p>
        </div>

        <hr className="my-8 border-white/30" />

        {/* Redes sociales (fondo naranja → iconos blancos para contraste) */}
        <ul className="flex justify-center gap-6" aria-label="Redes sociales">
          {footerSocialLinks.map((social) => (
            <li key={social.name}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.name} de Factoría F5`}
                className="inline-flex rounded-md p-1.5 transition-opacity hover:opacity-80 focus-visible:outline-white"
              >
                <img
                  src={social.icon}
                  alt=""
                  width="20"
                  height="20"
                  className="h-5 w-5 brightness-0 invert"
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Enlaces legales */}
        <ul className="mt-6 flex flex-wrap justify-center gap-x-2 gap-y-1 text-center text-sm sm:text-base">
          <li>Todos los derechos reservados {new Date().getFullYear()}</li>
          {legalLinks.map((item) => (
            <li key={item.label} className="flex gap-2">
              <span aria-hidden="true">|</span>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
