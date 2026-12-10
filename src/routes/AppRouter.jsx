import { Routes, Route } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout";
import AdminLayout from "../layouts/AdminLayout";
import Home from "../pages/Home";
import NewRequest from "../pages/NewRequest";
import Resources from "../pages/Resources";
import AdminDashboard from "../pages/AdminDashboard";
import BrandAssets from "../pages/BrandAssets";
import ReviewRequests from "../pages/ReviewRequests";
import TodoRequests from "../pages/TodoRequests";
import Team from "../pages/Team";
import NotFound from "../pages/NotFound";

function AppRouter() {
  return (
    <Routes>
      {/* Rutas públicas del portal */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/request" element={<NewRequest />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Rutas del panel del equipo */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="assets" element={<BrandAssets />} />
        <Route path="review" element={<ReviewRequests />} />
        <Route path="todo" element={<TodoRequests />} />
        <Route path="team" element={<Team />} />
      </Route>
    </Routes>
  );
}

export default AppRouter;
