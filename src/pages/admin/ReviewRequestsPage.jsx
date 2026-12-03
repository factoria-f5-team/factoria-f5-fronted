import AdminPageHeader from "../../components/admin/AdminPageHeader";
import useDocumentTitle from "../../hooks/useDocumentTitle";

// Esqueleto: aquí irá la lista de peticiones pendientes de revisión.
export default function ReviewRequestsPage() {
  useDocumentTitle("Revisión");

  return (
    <>
      <AdminPageHeader title="Revisión" subtitle="Peticiones pendientes de aceptar o rechazar." />
      <p className="rounded-2xl border border-dashed border-gray-300 bg-white p-6 text-center text-sm text-gray-500">
        Contenido pendiente.
      </p>
    </>
  );
}
