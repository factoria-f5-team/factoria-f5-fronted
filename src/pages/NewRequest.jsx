import { Link, useSearchParams } from "react-router-dom";
import RequestForm from "../components/RequestForm/RequestForm";

function NewRequest() {
  // Leemos ?type=poster|post|newsletter si viene desde una tarjeta de inicio
  const [searchParams] = useSearchParams();
  const typeFromUrl = searchParams.get("type") || "poster";

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-2">
        <Link
          to="/"
          className="inline-block text-sm font-medium text-gray-600 underline hover:text-[#FF4700]"
        >
          ← Volver al inicio
        </Link>

        <h1 className="text-2xl font-extrabold text-[#111827] sm:text-3xl">
          Solicitar una pieza
        </h1>
        <p className="text-sm text-gray-600">
          Rellena los datos de tu petición. Los campos con * son obligatorios.
        </p>
      </div>

      <RequestForm initialType={typeFromUrl} />
    </div>
  );
}

export default NewRequest;
