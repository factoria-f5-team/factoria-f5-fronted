import { Link } from "react-router-dom";
import { ROUTES } from "../../constants/routes";

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-2xl text-center">
      <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
        Portal de Comunicación Factoría F5
      </h1>
      <p className="mt-4 text-gray-600">
        Solicita carteles, publicaciones para redes sociales y newsletters de forma rápida y
        centralizada.
      </p>
      <Link
        to={ROUTES.newRequest}
        className="mt-6 inline-flex items-center justify-center rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        Solicitar una pieza
      </Link>
    </section>
  );
}
