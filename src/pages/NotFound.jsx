import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="mx-auto max-w-lg space-y-4 rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
      <p className="text-sm font-bold text-[#FF4700]">Error 404</p>
      <h1 className="text-2xl font-extrabold text-[#111827]">Página no encontrada</h1>
      <p className="text-sm text-gray-600">
        La ruta que buscas no existe dentro del portal de comunicación.
      </p>

      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          to="/"
          className="rounded-lg bg-[#FF4700] px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
        >
          Volver al inicio
        </Link>
        <Link
          to="/admin"
          className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-[#111827] hover:bg-gray-100"
        >
          Ir al Panel Equipo
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
