import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function TeamPage() {
  useDocumentTitle('Equipo');

  return (
    <div className="space-y-4">
      <h1 className="font-bold">Equipo de Comunicación</h1>

      <section className="space-y-2 border p-4">
        <h2 className="font-bold">Integrantes del equipo (esqueleto)</h2>
        <p>
          Aquí mostraremos y gestionaremos los miembros ficticios del equipo de comunicación que se
          pueden asignar a las peticiones.
        </p>
      </section>
    </div>
  );
}
