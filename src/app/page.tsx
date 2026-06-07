import { CTASection } from "@/components/CTASection";
import { FAQ } from "@/components/FAQ";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorks } from "@/components/HowItWorks";
import { TawkToWidget } from "@/components/TawkToWidget";
import { TrustStrip } from "@/components/TrustStrip";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <TrustStrip />
        <HowItWorks />
        <Features />
        <CTASection />
        <FAQ />
      </main>
      <Footer />
      <TawkToWidget />
    </>
  );
}
