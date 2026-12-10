import { Outlet } from "react-router-dom";
import Navbar from "../components/NavBar/Navbar";
import Footer from "../components/Footer/Footer";
import CodeRainBackground from "../components/Background/CodeRainBackground";

function PublicLayout() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#F4F5F7] text-[#111827] dark:bg-[#0d1117] dark:text-gray-100">
      <CodeRainBackground />

      <Navbar />

      <main className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:py-10">
        <Outlet />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}

export default PublicLayout;
