import logoFooter from "../../assets/logo/logo-footer.png";
import linkedinIcon from "../../assets/social-networks-logo/linkedin-in-brands-solid-full.svg";
import xIcon from "../../assets/social-networks-logo/x-twitter-brands-solid-full.svg";
import instagramIcon from "../../assets/social-networks-logo/instagram-brands-solid-full.svg";
import youtubeIcon from "../../assets/social-networks-logo/youtube-brands-solid-full.svg";
import facebookIcon from "../../assets/social-networks-logo/facebook-f-brands-solid-full.svg";

const footerSocialLinks = [
  { name: "LinkedIn", href: "https://www.linkedin.com/school/factoriaf5/", icon: linkedinIcon },
  { name: "X", href: "https://x.com/factoriaf5", icon: xIcon },
  { name: "Instagram", href: "https://www.instagram.com/factoria_f5/", icon: instagramIcon },
  { name: "YouTube", href: "https://www.youtube.com/@FactoriaF5", icon: youtubeIcon },
  { name: "Facebook", href: "https://www.facebook.com/factoriaf5/", icon: facebookIcon },
];

function Footer() {
  return (
    <footer className="bg-[#111827] py-8 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <img
            src={logoFooter}
            alt="Factoría F5"
            width="100"
            height="44"
            className="h-9 w-auto object-contain"
          />
          <p className="text-xs text-gray-300">
            Portal de Peticiones y Recursos de Marca — Factoría F5
          </p>
        </div>

        {/* Fondo oscuro → invertimos los iconos SVG a blanco para alto contraste */}
        <div className="flex items-center gap-4">
          {footerSocialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.name} de Factoría F5`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-[#fe4702]"
            >
              <img
                src={social.icon}
                alt=""
                width="18"
                height="18"
                className="h-4 w-4 brightness-0 invert"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
