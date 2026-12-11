import { useLanguage } from "../../context/LanguageContext";
import { LANGUAGES } from "../../i18n/translations";

function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div role="group" aria-label="Idioma / Language" className="inline-flex items-center gap-1">
      {LANGUAGES.map((item) => {
        const isActive = language === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLanguage(item.code)}
            aria-pressed={isActive}
            aria-label={item.name}
            className={`no-glow min-h-[36px] rounded px-2.5 py-1 text-sm font-semibold tracking-wide transition-colors sm:min-h-0 sm:px-2 sm:py-0.5 sm:text-xs ${
              isActive
                ? "bg-[#fe4702] text-white"
                : "text-[#4a4e57] hover:text-[#fe4702] dark:text-gray-300 dark:hover:text-[#fe4702]"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export default LanguageSwitcher;
