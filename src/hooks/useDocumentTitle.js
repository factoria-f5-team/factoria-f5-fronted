import { useEffect } from "react";

const BASE_TITLE = "Factoría F5";

/** Actualiza el <title> del documento al montar una vista. */
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${BASE_TITLE}` : BASE_TITLE;
  }, [title]);
}
