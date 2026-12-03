const sizes = {
  sm: "h-7 w-7 text-xs",
  md: "h-9 w-9 text-sm",
  lg: "h-12 w-12 text-base",
};

function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function Avatar({ src, name = "", size = "md", className = "" }) {
  const box = `${sizes[size]} shrink-0 rounded-full ${className}`;

  if (src) {
    return <img src={src} alt={name} className={`${box} object-cover`} />;
  }

  return (
    <span
      aria-label={name}
      className={`${box} inline-flex items-center justify-center bg-brand/10 font-semibold text-brand`}
    >
      {initials(name)}
    </span>
  );
}
