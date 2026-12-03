import { Card, PageHeader } from "../../components/common";

export default function Placeholder({ title }) {
  return (
    <>
      <PageHeader title={title} />
      <Card>
        <p className="text-gray-500">Contenido pendiente.</p>
      </Card>
    </>
  );
}
