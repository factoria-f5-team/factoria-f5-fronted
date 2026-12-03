import Hero from "../components/Home/Hero";
import BrandResources from "../components/Home/BrandResources";
import SocialLinks from "../components/Home/SocialLinks";
import SocialFeed from "../components/Home/SocialFeed";

function Home() {
  return (
    <div className="space-y-10">
      <Hero />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <BrandResources />
          <SocialLinks />
        </div>

        <SocialFeed />
      </div>
    </div>
  );
}

export default Home;
