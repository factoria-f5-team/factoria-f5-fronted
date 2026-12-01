import { NavLink } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { BrandLogo } from '../common/BrandLogo';

const ADMIN_NAV_ITEMS = [
  { to: ROUTES.ADMIN_ASSETS, label: 'Recursos de Marca' },
  { to: ROUTES.ADMIN_REVIEW, label: 'Revisión', badge: '0' },
  { to: ROUTES.ADMIN_TODO, label: 'Lista ToDo' },
  { to: ROUTES.ADMIN_TEAM, label: 'Equipo' },
];

export function AdminSidebar({ id, isOpen, onNavigate }) {
  return (
    <aside
      id={id}
      className={`${isOpen ? 'block' : 'hidden'} border-b p-4 md:block md:w-64 md:border-r md:border-b-0`}
    >
      <div className="mb-6">
        <BrandLogo to={ROUTES.ADMIN} />
      </div>

      <nav aria-label="Panel del equipo">
        <ul className="space-y-2">
          {ADMIN_NAV_ITEMS.map(({ to, label, badge }) => (
            <li key={to}>
              <NavLink
                to={to}
                onClick={onNavigate}
                className="flex items-center justify-between gap-2 p-2 aria-[current=page]:font-bold aria-[current=page]:underline"
              >
                <span>{label}</span>
                {badge !== undefined && (
                  <span>
                    ({badge}
                    <span className="sr-only"> pendientes</span>)
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
