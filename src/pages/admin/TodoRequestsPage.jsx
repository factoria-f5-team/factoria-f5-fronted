import AdminPageHeader from "../../components/admin/AdminPageHeader";
import TodoListSection from "../../components/admin/TodoListSection";
import useDocumentTitle from "../../hooks/useDocumentTitle";

export default function TodoRequestsPage() {
  useDocumentTitle("Lista ToDo");

  return (
    <>
      <AdminPageHeader title="Lista ToDo" subtitle="Peticiones aceptadas pendientes de producir." />
      <TodoListSection />
    </>
  );
}
