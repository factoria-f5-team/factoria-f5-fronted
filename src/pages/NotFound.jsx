import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-lg space-y-4 rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm dark:border-gray-700 dark:bg-[#161b26]">
      <p className="text-sm font-bold text-[#fe4702]">{t.notFound.badge}</p>
      <h1 className="text-2xl font-extrabold text-[#111827] dark:text-white">
        {t.notFound.title}
      </h1>
      <p className="text-sm text-gray-600 dark:text-gray-300">{t.notFound.body}</p>

      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          to="/"
          className="btn-glow rounded-lg bg-[#fe4702] px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
        >
          {t.notFound.backHome}
        </Link>
        <Link
          to="/admin"
          className="btn-glow rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-[#111827] hover:bg-gray-100 dark:border-gray-600 dark:text-gray-100 dark:hover:bg-gray-800"
        >
          {t.notFound.goAdmin}
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
