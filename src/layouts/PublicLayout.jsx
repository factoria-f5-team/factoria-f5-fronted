import { Outlet } from "react-router-dom";
import Navbar from "../components/NavBar/Navbar";
import Footer from "../components/Footer/Footer";

function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F4F5F7] text-[#111827]">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:py-10">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default PublicLayout;
