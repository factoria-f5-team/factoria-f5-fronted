import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { TodoListSection } from '../../components/admin/TodoListSection';

export function TodoRequestsPage() {
  useDocumentTitle('Lista ToDo');

  return (
    <div className="space-y-4">
      <h1 className="font-bold">Lista ToDo — Peticiones Aceptadas</h1>
      <TodoListSection showHeading={false} />
    </div>
  );
}
