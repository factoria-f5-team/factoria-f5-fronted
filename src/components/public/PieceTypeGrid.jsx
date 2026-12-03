import { Link } from "react-router-dom";
import { PIECE_TYPES } from "../../constants/pieceTypes";
import { ROUTES } from "../../constants/routes";

/** Accesos rápidos a cada tipo de pieza (llevan al formulario con el tipo preseleccionado). */
export default function PieceTypeGrid() {
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
      {PIECE_TYPES.map(({ id, label, icon: Icon }) => (
        <li key={id}>
          <Link
            to={`${ROUTES.newRequest}?tipo=${id}`}
            className="flex h-full flex-col items-center gap-3 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <Icon size={28} className="text-brand" aria-hidden="true" />
            <span className="font-semibold text-ink">{label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
