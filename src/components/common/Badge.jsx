const tones = {
  gray: "bg-gray-100 text-gray-600",
  brand: "bg-brand text-white",
  mint: "bg-teal-100 text-teal-700",
  purple: "bg-purple-100 text-purple-700",
  amber: "bg-orange-100 text-orange-700",
};


export default function Badge({ tone = "gray", className = "", children }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
