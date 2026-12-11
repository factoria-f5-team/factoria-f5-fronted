import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Hero from "../components/home/Hero";
import BrandResources from "../components/home/BrandResources";
import SocialLinks from "../components/home/SocialLinks";
import SocialFeed from "../components/home/SocialFeed";

function Home() {
  const containerRef = useRef(null);

  // Secuencia de entrada del inicio (Hero + bloques principales)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".gsap-hero-item", {
          y: 24,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
          clearProps: "transform,opacity",
        }).from(
          ".gsap-home-block",
          {
            y: 28,
            opacity: 0,
            duration: 0.55,
            stagger: 0.12,
            clearProps: "transform,opacity",
          },
          "-=0.25"
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="space-y-10">
      <Hero />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="gsap-home-block">
            <BrandResources />
          </div>
          <div className="gsap-home-block">
            <SocialLinks />
          </div>
        </div>

        <div className="gsap-home-block">
          <SocialFeed />
        </div>
      </div>
    </div>
  );
}

export default Home;
