import { createContext, useContext, useRef, useState } from "react";
import { useLanguage } from "./LanguageContext";

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef({});
  const nextIdRef = useRef(0);
  const { t } = useLanguage();

  function removeToast(id) {
    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id]);
      delete timersRef.current[id];
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }

  function scheduleRemoval(id) {
    if (timersRef.current[id]) clearTimeout(timersRef.current[id]);
    timersRef.current[id] = setTimeout(() => {
      removeToast(id);
    }, 3500);
  }

  function pauseRemoval(id) {
    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id]);
      delete timersRef.current[id];
    }
  }

  function showToast(message, type = "success") {
    nextIdRef.current += 1;
    const id = nextIdRef.current;
    setToasts((prev) => [...prev, { id, message, type }]);
    scheduleRemoval(id);

    if (typeof document !== "undefined" && typeof document.ariaNotify === "function") {
      document.ariaNotify(message);
    }
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Región fija para avisos flotantes accesibles */}
      <div
        role="region"
        aria-label={t.toasts.regionLabel}
        aria-live="polite"
        className="pointer-events-none fixed right-4 bottom-16 z-50 flex w-[min(92vw,22rem)] flex-col gap-2"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            onMouseEnter={() => pauseRemoval(toast.id)}
            onMouseLeave={() => scheduleRemoval(toast.id)}
            onFocus={() => pauseRemoval(toast.id)}
            onBlur={() => scheduleRemoval(toast.id)}
            className={`pointer-events-auto flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium shadow-lg ${
              toast.type === "error"
                ? "border-red-300 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200"
                : "border-green-300 bg-white text-[#111827] dark:border-green-800 dark:bg-[#161b26] dark:text-gray-100"
            }`}
          >
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={toast.type === "error" ? "text-red-600 dark:text-red-400" : "text-green-600 dark:text-green-400"}
              >
                {toast.type === "error" ? "!" : "✓"}
              </span>
              <span>{toast.message}</span>
            </span>

            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label={t.toasts.close}
              className="no-glow rounded px-1.5 py-0.5 text-xs font-bold text-gray-500 hover:text-[#fe4702] dark:text-gray-400"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  return useContext(ToastContext);
}
