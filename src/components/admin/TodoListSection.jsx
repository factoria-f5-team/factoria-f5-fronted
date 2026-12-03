import Avatar from "../common/Avatar";
import { getPieceType } from "../../constants/pieceTypes";

// TODO: sustituir por las peticiones aceptadas que devuelva la API.
const SAMPLE_TODOS = [
  { id: 1, type: "cartel", title: "Cartel Hackathon Sevilla 2026", date: "12 May", assignee: "Lucía M." },
  { id: 2, type: "post-redes", title: "Carrusel Apertura Bootcamp IA", date: "15 May", assignee: "Carlos R." },
  { id: 3, type: "newsletter", title: "Newsletter Mensual Comunidad", date: "20 May", assignee: "Ana G." },
];

const TONES = {
  purple: "bg-purple-100 text-purple-700",
  mint: "bg-teal-100 text-teal-700",
  amber: "bg-orange-100 text-orange-700",
};

export default function TodoListSection({ title = "Lista ToDo — Peticiones Aceptadas" }) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white shadow-sm">
      <h2 className="px-5 pt-5 text-lg font-bold text-ink sm:px-6 sm:pt-6">{title}</h2>

      <ul className="divide-y divide-gray-100 p-2 sm:p-3">
        {SAMPLE_TODOS.map(({ id, type, title: requestTitle, date, assignee }) => {
          const piece = getPieceType(type);
          return (
            <li key={id} className="flex flex-wrap items-center gap-3 px-3 py-3 sm:flex-nowrap sm:gap-4">
              <input
                type="checkbox"
                aria-label={`Marcar como hecha: ${requestTitle}`}
                className="h-4 w-4 shrink-0 rounded border-gray-300 accent-brand"
              />
              <span
                className={`inline-flex shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${TONES[piece.tone]}`}
              >
                {piece.label}
              </span>
              <div className="min-w-0 flex-1 basis-full sm:basis-auto">
                <p className="truncate font-semibold text-ink">{requestTitle}</p>
                <p className="text-xs text-gray-500">{date}</p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <Avatar name={assignee} size="sm" />
                <span className="hidden text-sm text-ink sm:inline">{assignee}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
