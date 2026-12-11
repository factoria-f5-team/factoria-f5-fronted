import { NavLink } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

function NavbarLinks({ isMobile = false, onClose }) {
  const { t } = useLanguage();

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-sm font-medium uppercase tracking-[2px] text-[#fe4702] underline underline-offset-8"
      : "text-sm font-medium uppercase tracking-[2px] text-[#212934] transition-colors hover:text-[#fe4702] dark:text-gray-200 dark:hover:text-[#fe4702]";

  const mobileLinkClass = ({ isActive }) =>
    isActive
      ? "block rounded-lg bg-orange-50 px-3 py-3 text-base font-semibold uppercase tracking-[1.5px] text-[#fe4702] dark:bg-orange-950/40"
      : "block rounded-lg px-3 py-3 text-base font-medium uppercase tracking-[1.5px] text-[#212934] transition-colors hover:bg-gray-50 hover:text-[#fe4702] dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-[#fe4702]";

  if (isMobile) {
    return (
      <div className="flex flex-col gap-1.5 py-2">
        <NavLink to="/" end onClick={onClose} className={mobileLinkClass}>
          {t.nav.home}
        </NavLink>
        <NavLink to="/request" onClick={onClose} className={mobileLinkClass}>
          {t.nav.request}
        </NavLink>
        <NavLink to="/resources" onClick={onClose} className={mobileLinkClass}>
          {t.nav.resources}
        </NavLink>
        <NavLink to="/admin" onClick={onClose} className={mobileLinkClass}>
          {t.nav.admin}
        </NavLink>
      </div>
    );
  }

  return (
    <div className="hidden items-center gap-8 md:flex lg:gap-12">
      <NavLink to="/" end className={linkClass}>
        {t.nav.home}
      </NavLink>
      <NavLink to="/request" className={linkClass}>
        {t.nav.request}
      </NavLink>
      <NavLink to="/resources" className={linkClass}>
        {t.nav.resources}
      </NavLink>
      <NavLink to="/admin" className={linkClass}>
        {t.nav.admin}
      </NavLink>
    </div>
  );
}

export default NavbarLinks;
