import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { HeroSection } from '../../components/public/HeroSection';
import { RequestTypeShortcuts } from '../../components/public/RequestTypeShortcuts';
import { SocialLinks } from '../../components/public/SocialLinks';
import { SocialFeedPreview } from '../../components/public/SocialFeedPreview';

export function HomePage() {
  useDocumentTitle('Inicio');

  return (
    <div className="space-y-6">
      <HeroSection />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <RequestTypeShortcuts />
          <SocialLinks />
        </div>

        <SocialFeedPreview />
      </div>
    </div>
  );
}
