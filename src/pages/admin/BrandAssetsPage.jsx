import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { BrandAssetsSection } from '../../components/admin/BrandAssetsSection';

export function BrandAssetsPage() {
  useDocumentTitle('Recursos de Marca');

  return (
    <div className="space-y-4">
      <h1 className="font-bold">Recursos de Marca</h1>
      <BrandAssetsSection showHeading={false} />
    </div>
  );
}
