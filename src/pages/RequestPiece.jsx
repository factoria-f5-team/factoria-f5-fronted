import { Card, Container, PageHeader } from "../components/common";

export default function RequestPiece() {
  return (
    <Container className="space-y-6 py-10">
      <PageHeader
        title="Pedir pieza"
        subtitle="Rellena el formulario para solicitar una pieza de comunicación."
      />
      <Card>
        <p className="text-gray-500">Formulario pendiente.</p>
      </Card>
    </Container>
  );
}
