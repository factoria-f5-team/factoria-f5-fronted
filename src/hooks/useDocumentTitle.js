import { useEffect } from 'react';

const APP_TITLE = 'Portal de Comunicación | Factoría F5';

export function useDocumentTitle(pageTitle) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | ${APP_TITLE}` : APP_TITLE;
  }, [pageTitle]);
}
