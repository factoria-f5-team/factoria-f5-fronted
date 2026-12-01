const TODO_SKELETON_ITEMS = [
  { id: 'slot-1', type: 'Cartel', title: 'Espacio para petición de cartel', meta: 'Fecha · Responsable' },
  { id: 'slot-2', type: 'Post Redes', title: 'Espacio para petición de redes sociales', meta: 'Fecha · Responsable' },
  { id: 'slot-3', type: 'Newsletter', title: 'Espacio para petición de newsletter', meta: 'Fecha · Responsable' },
];

export function TodoListSection({ showHeading = true }) {
  return (
    <section className="space-y-3 border p-4">
      {showHeading && <h2 className="font-bold">Lista ToDo — Peticiones Aceptadas</h2>}
      <p>
        Espacio reservado para las peticiones aceptadas asignadas al equipo de comunicación.
      </p>
      <ul className="space-y-2">
        {TODO_SKELETON_ITEMS.map(({ id, type, title, meta }) => (
          <li key={id} className="flex flex-wrap items-center justify-between gap-2 border p-3">
            <div>
              <span>[{type}]</span> <strong>{title}</strong>
            </div>
            <span>{meta}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
