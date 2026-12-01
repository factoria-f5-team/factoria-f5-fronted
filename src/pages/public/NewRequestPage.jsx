import { Link, useSearchParams } from 'react-router-dom';
import { ROUTES } from '../../constants/routes';
import { PIECE_TYPES } from '../../constants/pieceTypes';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function NewRequestPage() {
  useDocumentTitle('Pedir pieza');

  const [searchParams] = useSearchParams();
  const requestedTypeId = searchParams.get('type');
  const selectedType = PIECE_TYPES.find((item) => item.id === requestedTypeId);

  return (
    <div className="space-y-4">
      <h1 className="font-bold">Solicitar una pieza</h1>

      {selectedType && (
        <p>
          Tipo preseleccionado desde inicio: <strong>{selectedType.label}</strong>
        </p>
      )}

      <section className="space-y-2 border p-4">
        <h2 className="font-bold">Formulario de petición (esqueleto)</h2>
        <p>
          Aquí construiremos el formulario accesible para solicitar carteles, publicaciones para
          redes sociales o newsletters, con validaciones y envío a la API de FastAPI.
        </p>
      </section>

      <p>
        <Link to={ROUTES.HOME} className="underline">
          Volver al inicio
        </Link>
      </p>
    </div>
  );
}
