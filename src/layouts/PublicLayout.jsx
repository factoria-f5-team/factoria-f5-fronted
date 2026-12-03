import { Outlet } from "react-router-dom";
import SkipLink from "../components/common/SkipLink";
import PublicHeader from "../components/public/PublicHeader";
import PublicFooter from "../components/public/PublicFooter";

/** Estructura del portal público: cabecera, contenido y pie. */
export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <SkipLink />
      <PublicHeader />
      <main id="contenido-principal" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}
