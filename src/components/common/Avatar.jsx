const SIZES = {
  sm: "h-7 w-7 text-xs",
  md: "h-9 w-9 text-sm",
};

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

/** Avatar circular: imagen si hay `src`, si no las iniciales del nombre. */
export default function Avatar({ src, name = "", size = "md" }) {
  const box = `${SIZES[size]} shrink-0 rounded-full`;

  if (src) return <img src={src} alt={name} className={`${box} object-cover`} />;

  return (
    <span
      role="img"
      aria-label={name}
      className={`${box} inline-flex items-center justify-center bg-brand/10 font-semibold text-brand`}
    >
      {getInitials(name)}
    </span>
  );
}
