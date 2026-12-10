import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

function Hero() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-2xl space-y-5 text-center">
      <h1 className="gsap-hero-item text-3xl font-extrabold text-[#111827] dark:text-white sm:text-4xl">
        {t.hero.title}
      </h1>

      <p className="gsap-hero-item text-base text-gray-600 dark:text-gray-300 sm:text-lg">
        {t.hero.subtitle}
      </p>

      <div className="gsap-hero-item pt-1">
        <Link
          to="/request"
          className="btn-glow inline-block rounded-lg bg-[#fe4702] px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-orange-600"
        >
          {t.hero.cta}
        </Link>
      </div>
    </section>
  );
}

export default Hero;
