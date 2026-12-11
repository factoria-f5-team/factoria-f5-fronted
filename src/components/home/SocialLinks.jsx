import instagramIcon from "../../assets/social-networks-logo/instagram-brands-solid-full.svg";
import linkedinIcon from "../../assets/social-networks-logo/linkedin-in-brands-solid-full.svg";
import xIcon from "../../assets/social-networks-logo/x-twitter-brands-solid-full.svg";
import youtubeIcon from "../../assets/social-networks-logo/youtube-brands-solid-full.svg";

const socialChannels = [
  { name: "Instagram", href: "https://www.instagram.com/factoria_f5/", icon: instagramIcon },
  { name: "LinkedIn", href: "https://www.linkedin.com/school/factoriaf5/", icon: linkedinIcon },
  { name: "X", href: "https://x.com/factoriaf5", icon: xIcon },
  { name: "YouTube", href: "https://www.youtube.com/@FactoriaF5", icon: youtubeIcon },
];

function SocialLinks() {
  return (
    <section>
      <h2 className="sr-only">Redes sociales de Factoría F5</h2>
      <div className="grid grid-cols-4 gap-3">
        {socialChannels.map((channel) => (
          <a
            key={channel.name}
            href={channel.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${channel.name} de Factoría F5`}
            className="btn-glow flex h-14 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:border-[#fe4702] dark:border-gray-700 dark:bg-[#161b26]"
          >
            <img
              src={channel.icon}
              alt=""
              width="24"
              height="24"
              className="h-6 w-6 dark:brightness-0 dark:invert sm:h-5 sm:w-5"
            />
          </a>
        ))}
      </div>
    </section>
  );
}

export default SocialLinks;
