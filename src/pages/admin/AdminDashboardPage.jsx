import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { TodoListSection } from '../../components/admin/TodoListSection';
import { BrandAssetsSection } from '../../components/admin/BrandAssetsSection';

export function AdminDashboardPage() {
  useDocumentTitle('Panel del Equipo');

  return (
    <div className="space-y-6">
      <h1 className="font-bold">Panel del Equipo</h1>
      <TodoListSection showHeading />
      <BrandAssetsSection showHeading />
    </div>
  );
}
