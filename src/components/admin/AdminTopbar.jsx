import { Menu } from "lucide-react";
import Avatar from "../common/Avatar";

// TODO: sustituir por el usuario autenticado cuando exista login.
const CURRENT_USER = { name: "Equipo F5", avatar: null };

export default function AdminTopbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white/90 px-4 backdrop-blur sm:px-6">
      <button
        type="button"
        aria-label="Abrir menú"
        aria-controls="menu-admin"
        onClick={onMenuClick}
        className="rounded-lg p-2 text-ink hover:bg-surface lg:hidden"
      >
        <Menu size={22} />
      </button>

      {/* Mantiene el avatar a la derecha en escritorio */}
      <span className="hidden lg:block" />

      <Avatar src={CURRENT_USER.avatar} name={CURRENT_USER.name} />
    </header>
  );
}
