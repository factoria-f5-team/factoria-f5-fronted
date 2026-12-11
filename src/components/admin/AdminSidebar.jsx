import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import NavbarLogo from "../navbar/NavbarLogo";
import { getRequests } from "../../services/api";
import { useLanguage } from "../../context/LanguageContext";

function AdminSidebar({ isOpen, onClose }) {
  const [pendingCount, setPendingCount] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    getRequests()
      .then((data) => {
        const pending = data.filter((item) => item.status === "pending");
        setPendingCount(pending.length);
      })
      .catch(() => {});
  }, []);

  const linkClass = ({ isActive }) =>
    isActive
      ? "flex min-h-[44px] items-center justify-between rounded-lg bg-orange-50 px-3 py-2.5 text-base font-semibold text-[#fe4702] dark:bg-orange-950/40 md:min-h-0 md:text-sm"
      : "flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-[#111827] dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white md:min-h-0 md:text-sm";

  return (
    <aside
      className={`${
        isOpen ? "block" : "hidden"
      } border-b border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-[#161b26] md:block md:w-64 md:border-r md:border-b-0`}
    >
      <div className="mb-8">
        <NavbarLogo to="/admin" onClose={onClose} />
      </div>

      <nav aria-label={t.nav.admin} className="flex flex-col gap-1.5">
        <NavLink to="/admin" end onClick={onClose} className={linkClass}>
          <span>{t.nav.overview}</span>
        </NavLink>

        <NavLink to="/admin/assets" onClick={onClose} className={linkClass}>
          <span>{t.nav.brandAssets}</span>
        </NavLink>

        <NavLink to="/admin/review" onClick={onClose} className={linkClass}>
          <span>{t.nav.review}</span>
          {pendingCount > 0 && (
            <span className="rounded-full bg-[#fe4702] px-2 py-0.5 text-xs font-bold text-white">
              {pendingCount}
            </span>
          )}
        </NavLink>

        <NavLink to="/admin/todo" onClick={onClose} className={linkClass}>
          <span>{t.nav.todo}</span>
        </NavLink>

        <NavLink to="/admin/team" onClick={onClose} className={linkClass}>
          <span>{t.nav.team}</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default AdminSidebar;
