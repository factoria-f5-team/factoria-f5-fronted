import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

function getSavedScheme() {
  try {
    const value = localStorage.getItem("color-scheme");
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function getSystemScheme() {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function syncMetaColorScheme(storedScheme) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.content = storedScheme ?? "light dark";
  }
}

export function ThemeProvider({ children }) {
  const [storedScheme, setStoredScheme] = useState(getSavedScheme);
  const [systemScheme, setSystemScheme] = useState(getSystemScheme);

  const resolvedTheme = storedScheme ?? systemScheme;

  useEffect(() => {
    syncMetaColorScheme(storedScheme);
  }, [storedScheme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    function handleSystemChange(event) {
      setSystemScheme(event.matches ? "dark" : "light");
    }

    function handleStorage(event) {
      if (event.key === "color-scheme") {
        setStoredScheme(getSavedScheme());
      }
    }

    mediaQuery.addEventListener("change", handleSystemChange);
    window.addEventListener("storage", handleStorage);

    return () => {
      mediaQuery.removeEventListener("change", handleSystemChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  function toggleTheme() {
    const nextTarget = resolvedTheme === "dark" ? "light" : "dark";
    const currentSystem = getSystemScheme();

    if (nextTarget === currentSystem) {
      // Volvemos a seguir automáticamente el tema del sistema
      setStoredScheme(null);
      try {
        localStorage.removeItem("color-scheme");
      } catch {
        // Ignorar si localStorage no está disponible
      }
    } else {
      // Guardamos la preferencia explícita opuesta al sistema
      setStoredScheme(nextTarget);
      try {
        localStorage.setItem("color-scheme", nextTarget);
      } catch {
        // Ignorar si localStorage no está disponible
      }
    }
  }

  return (
    <ThemeContext.Provider value={{ resolvedTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  return useContext(ThemeContext);
}
