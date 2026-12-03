
export default function Card({
  title,
  actions,
  className = "",
  bodyClassName = "",
  children,
}) {
  return (
    <section
      className={`rounded-2xl border border-gray-200 bg-white shadow-sm ${className}`}
    >
      {title && (
        <header className="flex items-center justify-between gap-3 px-5 pt-5 sm:px-6 sm:pt-6">
          <h2 className="text-lg font-bold text-ink">{title}</h2>
          {actions}
        </header>
      )}
      <div className={`p-5 sm:p-6 ${bodyClassName}`}>{children}</div>
    </section>
  );
}
