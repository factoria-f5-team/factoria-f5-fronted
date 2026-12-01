import { Link, NavLink } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { BrandLogo } from '../common/BrandLogo';

const PUBLIC_NAV_ITEMS = [
  { to: ROUTES.HOME, label: 'Inicio', end: true },
  { to: ROUTES.NEW_REQUEST, label: 'Pedir pieza', end: false },
];

export function PublicHeader() {
  return (
    <header className="border-b p-4">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <BrandLogo to={ROUTES.HOME} />

        <nav aria-label="Principal">
          <ul className="flex flex-wrap items-center gap-4">
            {PUBLIC_NAV_ITEMS.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className="aria-[current=page]:font-bold aria-[current=page]:underline"
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Link to={ROUTES.ADMIN} className="border px-3 py-1">
          Panel Equipo
        </Link>
      </div>
    </header>
  );
}
