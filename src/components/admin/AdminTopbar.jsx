import { Link } from "react-router-dom";
import LanguageSwitcher from "../common/LanguageSwitcher";
import ThemeToggle from "../common/ThemeToggle";
import { useLanguage } from "../../context/LanguageContext";

function AdminTopbar({ isOpen, onToggle }) {
  const { t } = useLanguage();

  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-3.5 dark:border-gray-800 dark:bg-[#161b26] sm:gap-4 sm:px-5 sm:py-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="min-h-[44px] rounded-lg border border-gray-300 bg-white px-4 py-2 text-base font-medium text-[#111827] dark:border-gray-600 dark:bg-[#1f2636] dark:text-gray-100 md:hidden"
        >
          {t.nav.menu}
        </button>

        <Link
          to="/"
          className="py-1 text-base font-medium text-gray-600 underline underline-offset-4 hover:text-[#fe4702] dark:text-gray-300 sm:py-0 sm:text-sm"
        >
          {t.nav.backToPortal}
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <LanguageSwitcher />
        <ThemeToggle />

        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fe4702] text-xs font-bold text-white"
          >
            F5
          </span>
          <span className="hidden text-sm font-semibold text-[#111827] dark:text-white sm:inline">
            {t.nav.commsTeam}
          </span>
        </div>
      </div>
    </header>
  );
}

export default AdminTopbar;
