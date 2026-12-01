import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import { PublicLayout } from '../layouts/PublicLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { HomePage } from '../pages/public/HomePage';
import { NewRequestPage } from '../pages/public/NewRequestPage';
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage';
import { BrandAssetsPage } from '../pages/admin/BrandAssetsPage';
import { ReviewRequestsPage } from '../pages/admin/ReviewRequestsPage';
import { TodoRequestsPage } from '../pages/admin/TodoRequestsPage';
import { TeamPage } from '../pages/admin/TeamPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.NEW_REQUEST} element={<NewRequestPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route path={ROUTES.ADMIN} element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="assets" element={<BrandAssetsPage />} />
          <Route path="review" element={<ReviewRequestsPage />} />
          <Route path="todo" element={<TodoRequestsPage />} />
          <Route path="team" element={<TeamPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
