import { LocaleProvider, useLocale } from "./context/LocaleContext";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { TrustStrip } from "./components/TrustStrip";
import { ServicesSection } from "./components/ServicesSection";
import { ReviewsSection } from "./components/ReviewsSection";
import { MethodSection } from "./components/MethodSection";
import { TeamSection } from "./components/TeamSection";
import { GallerySection } from "./components/GallerySection";
import { PartnerSection } from "./components/PartnerSection";
import { FinalCta } from "./components/FinalCta";
import { Footer } from "./components/Footer";

function LandingPage() {
  const { t } = useLocale();
  return (
    <div className="min-h-screen">
      <a className="skip-link" href="#main">{t("accessibility.skip")}</a>
      <Header />
      <main id="main">
        <Hero />
        <TrustStrip />
        <ServicesSection />
        <ReviewsSection />
        <MethodSection />
        <TeamSection />
        <GallerySection />
        <PartnerSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return <LocaleProvider><LandingPage /></LocaleProvider>;
}
