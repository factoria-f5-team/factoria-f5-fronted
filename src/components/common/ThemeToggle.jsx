import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";

function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t.theme.switchToLight : t.theme.switchToDark}
      className="no-glow inline-flex min-h-[36px] items-center gap-1 rounded-full border border-gray-300 bg-white px-3 py-1 text-sm font-semibold text-[#111827] transition-colors hover:border-[#fe4702] hover:text-[#fe4702] dark:border-gray-600 dark:bg-[#1f2636] dark:text-gray-100 sm:min-h-0 sm:px-2.5 sm:py-0.5 sm:text-xs"
    >
      <span aria-hidden="true">{isDark ? "☀️" : "🌙"}</span>
      <span className="hidden sm:inline">{isDark ? t.theme.light : t.theme.dark}</span>
    </button>
  );
}

export default ThemeToggle;
