import HeroSection from "../../components/public/HeroSection";
import PieceTypeGrid from "../../components/public/PieceTypeGrid";
import SocialLinks from "../../components/public/SocialLinks";
import InstagramGallery from "../../components/public/InstagramGallery";
import useDocumentTitle from "../../hooks/useDocumentTitle";

export default function HomePage() {
  useDocumentTitle("Inicio");

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <HeroSection />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <PieceTypeGrid />
          <SocialLinks />
        </div>
        <InstagramGallery />
      </div>
    </div>
  );
}
