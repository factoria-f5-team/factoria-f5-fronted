import { Navigate, Route, Routes } from "react-router-dom";
import { AdminLayout, PublicLayout } from "./components/layout";
import Home from "./pages/Home";
import RequestPiece from "./pages/RequestPiece";
import BrandResources from "./pages/admin/BrandResources";
import Placeholder from "./pages/admin/Placeholder";

export default function App() {
  return (
    <Routes>
      {/* Web pública */}
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="pedir-pieza" element={<RequestPiece />} />
      </Route>

      {/* Panel de equipo */}
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<BrandResources />} />
        <Route path="revision" element={<Placeholder title="Revisión" />} />
        <Route path="todo" element={<Placeholder title="Lista ToDo — Peticiones Aceptadas" />} />
        <Route path="equipo" element={<Placeholder title="Equipo" />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
