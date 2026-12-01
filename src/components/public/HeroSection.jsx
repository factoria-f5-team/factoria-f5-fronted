import { Link } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';

export function HeroSection() {
  return (
    <section className="space-y-3 border p-4">
      <h1 className="font-bold">Portal de Comunicación Factoría F5</h1>
      <p>
        Solicita carteles, publicaciones para redes sociales y newsletters de forma rápida y
        centralizada.
      </p>
      <div>
        <Link to={ROUTES.NEW_REQUEST} className="inline-block border px-4 py-2">
          Solicitar una pieza
        </Link>
      </div>
    </section>
  );
}
