const socialChannels = [
  { name: "Instagram", href: "https://www.instagram.com/factoriaf5/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/school/factoriaf5/" },
  { name: "X", href: "https://x.com/factoriaf5" },
  { name: "YouTube", href: "https://www.youtube.com/@FactoriaF5" },
];

function SocialLinks() {
  return (
    <section>
      <h2 className="sr-only">Redes sociales de Factoría F5</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {socialChannels.map((channel) => (
          <a
            key={channel.name}
            href={channel.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center rounded-2xl border border-gray-200 bg-white text-sm font-semibold text-[#111827] shadow-sm transition hover:border-[#FF4700] hover:text-[#FF4700]"
          >
            {channel.name}
          </a>
        ))}
      </div>
    </section>
  );
}

export default SocialLinks;
