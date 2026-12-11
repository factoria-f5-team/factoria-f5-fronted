import { useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import RequestForm from "../components/request-form/RequestForm";
import { useLanguage } from "../context/LanguageContext";

function NewRequest() {
  const [searchParams] = useSearchParams();
  const typeFromUrl = searchParams.get("type") || "poster";
  const containerRef = useRef(null);
  const { t } = useLanguage();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".gsap-request-item", {
          y: 22,
          opacity: 0,
          duration: 0.45,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="mx-auto max-w-2xl space-y-6">
      <div className="gsap-request-item space-y-2">
        <Link
          to="/"
          className="inline-block py-1 text-base font-medium text-gray-600 underline hover:text-[#fe4702] dark:text-gray-300 sm:py-0 sm:text-sm"
        >
          {t.requestForm.backHome}
        </Link>

        <h1 className="text-3xl font-extrabold text-[#111827] dark:text-white">
          {t.requestForm.pageTitle}
        </h1>
        <p className="text-base text-gray-600 dark:text-gray-300 sm:text-sm">
          {t.requestForm.pageSubtitle}
        </p>
      </div>

      <div className="gsap-request-item">
        <RequestForm initialType={typeFromUrl} />
      </div>
    </div>
  );
}

export default NewRequest;
