import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function ReviewRequestsPage() {
  useDocumentTitle('Revisión de Peticiones');

  return (
    <div className="space-y-4">
      <h1 className="font-bold">Revisión de Peticiones</h1>

      <section className="space-y-2 border p-4">
        <h2 className="font-bold">Peticiones pendientes de revisión (esqueleto)</h2>
        <p>
          Aquí el equipo revisará las peticiones entrantes para aceptarlas, rechazarlas o asignar
          responsable mediante la API de FastAPI.
        </p>
      </section>
    </div>
  );
}
