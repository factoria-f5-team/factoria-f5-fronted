import { FileText, Mail, MessageSquareText } from "lucide-react";

/** Catálogo base de piezas que se pueden solicitar. */
export const PIECE_TYPES = [
  {
    id: "cartel",
    label: "Cartel",
    description: "Cartel o póster para eventos y difusión.",
    icon: FileText,
    tone: "purple",
  },
  {
    id: "post-redes",
    label: "Post Redes",
    description: "Publicación o carrusel para redes sociales.",
    icon: MessageSquareText,
    tone: "mint",
  },
  {
    id: "newsletter",
    label: "Newsletter",
    description: "Boletín informativo por correo.",
    icon: Mail,
    tone: "amber",
  },
];

export const getPieceType = (id) => PIECE_TYPES.find((p) => p.id === id);
