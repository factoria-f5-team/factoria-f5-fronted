import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

export function BrandLogo({ to = ROUTES.HOME }) {
  return (
    <Link to={to} className="inline-flex items-center gap-1 font-bold">
      <span>FACTORÍA</span>
      <span>F5</span>
    </Link>
  );
}
