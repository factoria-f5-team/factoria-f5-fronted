import { Plus } from "lucide-react";
import { Badge, Button, Card } from "../../components/common";

const resources = [
  { id: 1, name: "Logotipo Oficial", tag: "Identidad" },
  { id: 2, name: "Plantilla Redes", tag: "Social Media" },
  { id: 3, name: "Guía de Estilo", tag: "Branding" },
];

export default function BrandResources() {
  return (
    <>
      <Card
        title="Recursos de Marca"
        actions={
          <Button className="px-3">
            <Plus size={16} aria-hidden="true" /> Subir recurso
          </Button>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((r) => (
            <article
              key={r.id}
              className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm"
            >
              <div className="mb-3 aspect-[4/3] rounded-lg bg-surface" />
              <h3 className="font-semibold text-ink">{r.name}</h3>
              <Badge className="mt-2">{r.tag}</Badge>
            </article>
          ))}
        </div>
      </Card>
    </>
  );
}
