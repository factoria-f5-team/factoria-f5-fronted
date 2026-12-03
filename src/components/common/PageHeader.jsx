
export default function PageHeader({
  title,
  subtitle,
  actions,
  align = "left",
  className = "",
}) {
  const centered = align === "center";

  return (
    <div
      className={`flex flex-col gap-4 ${
        centered
          ? "items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between"
      } ${className}`}
    >
      <div className={centered ? "max-w-2xl" : ""}>
        <h1
          className={`font-extrabold tracking-tight text-ink ${
            centered ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"
          }`}
        >
          {title}
        </h1>
        {subtitle && <p className="mt-3 text-gray-600">{subtitle}</p>}
      </div>
      {actions && <div className="flex gap-3">{actions}</div>}
    </div>
  );
}
