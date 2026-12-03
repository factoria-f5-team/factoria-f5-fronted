import { ClipboardList, EyeOff, LayoutGrid, Users } from "lucide-react";

export const publicNav = [
  { to: "/", label: "Inicio", end: true },
  { to: "/pedir-pieza", label: "Pedir pieza" },
];


export const adminNav = [
  { to: "/admin", label: "Recursos de Marca", icon: LayoutGrid, end: true },
  { to: "/admin/revision", label: "Revisión", icon: EyeOff, badgeKey: "review" },
  { to: "/admin/todo", label: "Lista ToDo", icon: ClipboardList },
  { to: "/admin/equipo", label: "Equipo", icon: Users },
];
