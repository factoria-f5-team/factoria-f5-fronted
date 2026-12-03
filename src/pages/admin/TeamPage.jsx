import AdminPageHeader from "../../components/admin/AdminPageHeader";
import useDocumentTitle from "../../hooks/useDocumentTitle";

// Esqueleto: aquí irá el listado de miembros del equipo.
export default function TeamPage() {
  useDocumentTitle("Equipo");

  return (
    <>
      <AdminPageHeader title="Equipo" subtitle="Personas que gestionan las peticiones." />
      <p className="rounded-2xl border border-dashed border-gray-300 bg-white p-6 text-center text-sm text-gray-500">
        Contenido pendiente.
      </p>
    </>
  );
}
