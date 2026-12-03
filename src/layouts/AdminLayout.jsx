import { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/Admin/AdminSidebar";
import AdminTopbar from "../components/Admin/AdminTopbar";

function AdminLayout() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F5F7] text-[#111827] md:flex-row">
      <AdminSidebar isOpen={isOpen} onClose={closeMenu} />

      <div className="flex flex-1 flex-col">
        <AdminTopbar isOpen={isOpen} onToggle={toggleMenu} />

        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
