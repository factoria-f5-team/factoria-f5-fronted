import { Menu } from "lucide-react";
import { Avatar } from "../common";


export default function AdminTopbar({ onMenuClick, user = { name: "Equipo F5" } }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white/90 px-4 backdrop-blur sm:px-6">
      <button
        type="button"
        aria-label="Abrir menú"
        onClick={onMenuClick}
        className="rounded-lg p-2 text-ink hover:bg-surface lg:hidden"
      >
        <Menu size={22} />
      </button>

      {/* Empuja el avatar a la derecha en escritorio */}
      <span className="hidden lg:block" />

      <Avatar src={user.avatar} name={user.name} />
    </header>
  );
}
