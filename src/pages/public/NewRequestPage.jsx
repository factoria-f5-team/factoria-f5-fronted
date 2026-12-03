import { useSearchParams } from "react-router-dom";
import { PIECE_TYPES } from "../../constants/pieceTypes";
import useDocumentTitle from "../../hooks/useDocumentTitle";

// Esqueleto: aquí irá el formulario de petición. Ya lee el tipo desde ?tipo=...
export default function NewRequestPage() {
  useDocumentTitle("Pedir pieza");
  const [searchParams, setSearchParams] = useSearchParams();
  const selected = searchParams.get("tipo");

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-10 sm:px-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Pedir pieza</h1>
        <p className="mt-1 text-gray-600">
          Elige el tipo de pieza y rellena los datos de tu petición.
        </p>
      </div>

      <fieldset className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
        <legend className="px-1 text-sm font-semibold text-ink">Tipo de pieza</legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-3">
          {PIECE_TYPES.map(({ id, label, description, icon: Icon }) => {
            const active = selected === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setSearchParams({ tipo: id })}
                className={`flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition ${
                  active
                    ? "border-brand bg-brand/5"
                    : "border-gray-200 bg-white hover:border-gray-300"
                }`}
              >
                <Icon size={22} className="text-brand" aria-hidden="true" />
                <span className="font-semibold text-ink">{label}</span>
                <span className="text-xs text-gray-500">{description}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <p className="rounded-2xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
        Formulario pendiente.
      </p>
    </div>
  );
}
