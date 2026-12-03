import { FileText, Mail, MessageSquareText } from "lucide-react";
import { Link } from "react-router-dom";
import { Button, Container, PageHeader } from "../components/common";

const pieces = [
  { label: "Cartel", icon: FileText },
  { label: "Post Redes", icon: MessageSquareText },
  { label: "Newsletter", icon: Mail },
];

export default function Home() {
  return (
    <Container className="py-12 sm:py-16">
      <PageHeader
        align="center"
        title="Portal de Comunicación Factoría F5"
        subtitle="Solicita carteles, publicaciones para redes sociales y newsletters de forma rápida y centralizada."
        actions={<Button to="/pedir-pieza">Solicitar una pieza</Button>}
      />

      <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3">
        {pieces.map(({ label, icon: Icon }) => (
          <Link
            key={label}
            to="/pedir-pieza"
            className="flex flex-col items-center gap-3 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <Icon size={28} className="text-brand" aria-hidden="true" />
            <span className="font-semibold text-ink">{label}</span>
          </Link>
        ))}
      </div>
    </Container>
  );
}
