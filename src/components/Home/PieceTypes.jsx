import { Link } from "react-router-dom";

const pieceTypes = [
  {
    id: "poster",
    label: "Cartel",
    description: "Cartelería para eventos, hackathons y convocatorias.",
  },
  {
    id: "post",
    label: "Post Redes",
    description: "Publicaciones y carruseles para redes sociales.",
  },
  {
    id: "newsletter",
    label: "Newsletter",
    description: "Boletines periódicos para la comunidad.",
  },
];

function PieceTypes() {
  return (
    <section className="space-y-3">
      <h2 className="sr-only">Tipos de pieza</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {pieceTypes.map((piece) => (
          <Link
            key={piece.id}
            to={`/request?type=${piece.id}`}
            className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm transition hover:border-[#FF4700] hover:shadow-md"
          >
            <span className="rounded-lg bg-orange-50 px-3 py-1 text-xs font-bold text-[#FF4700]">
              {piece.label}
            </span>
            <h3 className="text-base font-bold text-[#111827]">{piece.label}</h3>
            <p className="text-xs text-gray-500">{piece.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default PieceTypes;
