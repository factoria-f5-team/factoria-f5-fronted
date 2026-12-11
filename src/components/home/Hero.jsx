import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

function Hero() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-2xl space-y-5 text-center">
      <h1 className="gsap-hero-item text-3xl leading-tight font-extrabold text-[#111827] dark:text-white sm:text-4xl">
        {t.hero.title}
      </h1>

      <p className="gsap-hero-item text-lg leading-relaxed text-gray-600 dark:text-gray-300">
        {t.hero.subtitle}
      </p>

      <div className="gsap-hero-item pt-2">
        <Link
          to="/request"
          className="btn-glow inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#fe4702] px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-orange-600 sm:w-auto sm:py-3"
        >
          {t.hero.cta}
        </Link>
      </div>
    </section>
  );
}

export default Hero;
