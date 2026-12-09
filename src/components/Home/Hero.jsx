import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="mx-auto max-w-2xl space-y-5 text-center">
      <h1 className="text-3xl font-extrabold text-[#111827] sm:text-4xl">
        Portal de Comunicación Factoría F5
      </h1>

      <p className="text-base text-gray-600 sm:text-lg">
        Solicita carteles, publicaciones para redes sociales y newsletters de forma rápida y
        centralizada.
      </p>

      <div className="pt-1">
        <Link
          to="/request"
          className="inline-block rounded-lg bg-[#fe4702] px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-orange-600"
        >
          Solicitar una pieza
        </Link>
      </div>
    </section>
  );
}

export default Hero;
