import { Container } from "../common";

export default function PublicFooter() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <Container className="flex flex-col items-center justify-between gap-2 py-6 text-sm text-gray-500 sm:flex-row">
        <p>© {new Date().getFullYear()} Factoría F5 · Portal de Comunicación</p>
        <p>Peticiones y recursos de marca</p>
      </Container>
    </footer>
  );
}
