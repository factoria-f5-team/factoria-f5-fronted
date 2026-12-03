import TodoListSection from "../../components/admin/TodoListSection";
import BrandAssetsSection from "../../components/admin/BrandAssetsSection";
import useDocumentTitle from "../../hooks/useDocumentTitle";

/** Resumen del panel: peticiones aceptadas + recursos de marca (como en el mockup). */
export default function AdminDashboardPage() {
  useDocumentTitle("Panel de equipo");

  return (
    <>
      <TodoListSection />
      <BrandAssetsSection />
    </>
  );
}
