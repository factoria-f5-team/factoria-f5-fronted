import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { SkipLink } from '../components/common/SkipLink';
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { AdminTopbar } from '../components/admin/AdminTopbar';

const SIDEBAR_ID = 'admin-sidebar';

export function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleToggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const handleCloseSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <SkipLink targetId="main-content" />

      <AdminSidebar
        id={SIDEBAR_ID}
        isOpen={isSidebarOpen}
        onNavigate={handleCloseSidebar}
      />

      <div className="flex flex-1 flex-col">
        <AdminTopbar
          sidebarId={SIDEBAR_ID}
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={handleToggleSidebar}
        />

        <main id="main-content" className="flex-1 p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
