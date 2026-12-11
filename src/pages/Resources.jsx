import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { getAssets } from "../services/api";
import { useLanguage } from "../context/LanguageContext";

const filterKeys = ["all", "logo", "template", "photo", "guide"];

function Resources() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const containerRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    let active = true;

    getAssets()
      .then((data) => {
        if (active) setAssets(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function reloadAssets() {
    setLoading(true);
    setError("");

    try {
      const data = await getAssets();
      setAssets(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const visibleAssets =
    activeFilter === "all" ? assets : assets.filter((item) => item.category === activeFilter);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".gsap-resources-intro", {
          y: 20,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: containerRef }
  );

  useGSAP(
    () => {
      if (loading || error || visibleAssets.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".gsap-resource-card", {
          y: 22,
          opacity: 0,
          scale: 0.97,
          duration: 0.4,
          stagger: 0.07,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });
    },
    {
      scope: containerRef,
      dependencies: [loading, activeFilter, visibleAssets.length],
      revertOnUpdate: true,
    }
  );

  return (
    <div ref={containerRef} className="space-y-8">
      <section className="gsap-resources-intro mx-auto max-w-2xl space-y-3 text-center">
        <h1 className="text-3xl font-extrabold text-[#111827] dark:text-white sm:text-4xl">
          {t.brandResources.title}
        </h1>
        <p className="text-base text-gray-600 dark:text-gray-300">{t.brandResources.subtitle}</p>
      </section>

      <div
        role="group"
        aria-label={t.brandResources.title}
        className="gsap-resources-intro flex flex-wrap justify-center gap-2"
      >
        {filterKeys.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveFilter(key)}
            aria-pressed={activeFilter === key}
            className={`min-h-[44px] rounded-full px-4 py-2 text-base font-semibold transition-colors sm:min-h-0 sm:text-sm ${
              activeFilter === key
                ? "bg-[#fe4702] text-white"
                : "border border-gray-300 bg-white text-[#111827] hover:border-[#fe4702] hover:text-[#fe4702] dark:border-gray-600 dark:bg-[#161b26] dark:text-gray-100"
            }`}
          >
            {t.brandResources.filterLabels[key]}
          </button>
        ))}
      </div>

      {loading && (
        <p className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-[#161b26] dark:text-gray-400">
          {t.brandResources.loading}
        </p>
      )}

      {!loading && error && (
        <div
          role="alert"
          className="space-y-3 rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
        >
          <p>{error}</p>
          <button
            type="button"
            onClick={reloadAssets}
            className="rounded-lg border border-red-300 bg-white px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 dark:border-red-700 dark:bg-transparent dark:text-red-200"
          >
            {t.brandResources.retry}
          </button>
        </div>
      )}

      {!loading && !error && visibleAssets.length === 0 && (
        <p className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-[#161b26] dark:text-gray-400">
          {t.brandResources.emptyCategory}
        </p>
      )}

      {!loading && !error && visibleAssets.length > 0 && (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleAssets.map((asset) => (
            <li key={asset.id} className="gsap-resource-card">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:border-[#fe4702] hover:shadow-md dark:border-gray-700 dark:bg-[#161b26]">
                <div className="flex h-48 items-center justify-center bg-[#F4F5F7] dark:bg-[#0d1117]">
                  <img
                    src={asset.file_url}
                    alt={asset.title}
                    loading="lazy"
                    className="h-full w-full object-contain p-4"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <div className="space-y-2">
                    <span className="inline-block rounded-full bg-orange-50 px-2.5 py-0.5 text-xs font-semibold text-[#fe4702] dark:bg-orange-950/40">
                      {t.brandResources.categories[asset.category] || asset.category}
                    </span>
                    <h2 className="text-lg font-bold text-[#111827] dark:text-white sm:text-base">
                      {asset.title}
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 sm:text-xs">
                      {t.brandResources.uploadedOn} {asset.created_at}
                    </p>
                  </div>

                  <a
                    href={asset.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glow inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#fe4702] px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-orange-600 sm:min-h-0 sm:py-2.5 sm:text-sm"
                  >
                    {t.brandResources.viewDownload}
                    <span className="sr-only"> {asset.title}</span>
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Resources;
