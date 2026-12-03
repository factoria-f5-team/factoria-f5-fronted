import BrandLogo from "../common/BrandLogo";
import SocialIcon from "../common/SocialIcon";
import { SOCIAL_LINKS } from "../../constants/socialLinks";

// TODO: confirmar estas URLs con el equipo.
const TRAINING_URL = "https://factoriaf5.org";
const COLLABORATE_URL = "https://factoriaf5.org";
const LEGAL_LINKS = [
  { label: "Política de Privacidad", href: "#" },
  { label: "Política de Cookies", href: "#" },
  { label: "Contacto", href: "#" },
  { label: "Transparencia", href: "#" },
];

// Foco blanco: el naranja de marca no se vería sobre el fondo naranja.
const linkClass = "underline-offset-4 hover:underline focus-visible:outline-white";

export default function PublicFooter() {
  return (
    <footer className="bg-brand text-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <BrandLogo variant="light" />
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

        {/* Redes sociales */}
        <ul className="flex justify-center gap-6" aria-label="Redes sociales">
          {SOCIAL_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={`${label} de Factoría F5`}
                className="inline-flex rounded-md p-1 transition-opacity hover:opacity-80 focus-visible:outline-white"
              >
                <SocialIcon name={label} />
              </a>
            </li>
          ))}
        </ul>

        {/* Legales */}
        <ul className="mt-6 flex flex-wrap justify-center gap-x-2 gap-y-1 text-center text-sm sm:text-base">
          <li>Todos los derechos reservados {new Date().getFullYear()}</li>
          {LEGAL_LINKS.map(({ label, href }) => (
            <li key={label} className="flex gap-2">
              <span aria-hidden="true">|</span>
              <a href={href} className={linkClass}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
