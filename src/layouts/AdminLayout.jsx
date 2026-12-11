import { useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminTopbar from "../components/admin/AdminTopbar";
import CodeRainBackground from "../components/background/CodeRainBackground";

function AdminLayout() {
  const [isOpen, setIsOpen] = useState(false);
  const mainRef = useRef(null);
  const { pathname } = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(mainRef.current, {
          y: 14,
          opacity: 0,
          duration: 0.35,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { dependencies: [pathname], revertOnUpdate: true }
  );

  return (
    <div className="relative flex min-h-screen flex-col bg-[#F4F5F7] text-[#111827] dark:bg-[#0d1117] dark:text-gray-100 md:flex-row">
      <CodeRainBackground />

      <div className="relative z-10 md:flex">
        <AdminSidebar isOpen={isOpen} onClose={closeMenu} />
      </div>

      <div className="relative z-10 flex flex-1 flex-col">
        <AdminTopbar isOpen={isOpen} onToggle={toggleMenu} />

        <main ref={mainRef} className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
