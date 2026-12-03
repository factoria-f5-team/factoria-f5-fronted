import { Route, Routes } from "react-router-dom";
import { ROUTES } from "../constants/routes";
import PublicLayout from "../layouts/PublicLayout";
import AdminLayout from "../layouts/AdminLayout";
import HomePage from "../pages/public/HomePage";
import NewRequestPage from "../pages/public/NewRequestPage";
import AdminDashboardPage from "../pages/admin/AdminDashboardPage";
import BrandAssetsPage from "../pages/admin/BrandAssetsPage";
import ReviewRequestsPage from "../pages/admin/ReviewRequestsPage";
import TodoRequestsPage from "../pages/admin/TodoRequestsPage";
import TeamPage from "../pages/admin/TeamPage";
import NotFoundPage from "../pages/NotFoundPage";

export default function AppRouter() {
  return (
    <Routes>
      {/* Portal público (+ 404 para cualquier ruta desconocida) */}
      <Route element={<PublicLayout />}>
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route path={ROUTES.newRequest} element={<NewRequestPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Panel de equipo */}
      <Route element={<AdminLayout />}>
        <Route path={ROUTES.admin.root} element={<AdminDashboardPage />} />
        <Route path={ROUTES.admin.brandAssets} element={<BrandAssetsPage />} />
        <Route path={ROUTES.admin.review} element={<ReviewRequestsPage />} />
        <Route path={ROUTES.admin.todo} element={<TodoRequestsPage />} />
        <Route path={ROUTES.admin.team} element={<TeamPage />} />
      </Route>
    </Routes>
  );
}
