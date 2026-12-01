import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { PIECE_TYPES } from '../../constants/pieceTypes';

export function RequestTypeShortcuts() {
  return (
    <section className="space-y-3 border p-4">
      <h2 className="font-bold">Tipos de pieza</h2>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {PIECE_TYPES.map(({ id, label, description }) => (
          <li key={id}>
            <Link
              to={`${ROUTES.NEW_REQUEST}?type=${id}`}
              className="block space-y-1 border p-4"
            >
              <h3 className="font-bold">{label}</h3>
              <p>{description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
