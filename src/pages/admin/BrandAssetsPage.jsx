import AdminPageHeader from "../../components/admin/AdminPageHeader";
import BrandAssetsSection from "../../components/admin/BrandAssetsSection";
import useDocumentTitle from "../../hooks/useDocumentTitle";

export default function BrandAssetsPage() {
  useDocumentTitle("Recursos de marca");

  return (
    <>
      <AdminPageHeader title="Recursos de Marca" subtitle="Logotipos, plantillas y guías de estilo." />
      <BrandAssetsSection />
    </>
  );
}
