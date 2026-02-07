import AnnouncementBanner from '@/components/layout/announcement-banner';
import BenefitsSection from '@/components/landing/benefits-section';
import FaqSection from '@/components/landing/faq-section';
import GuaranteeSection from '@/components/landing/guarantee-section';
import HeroSection from '@/components/landing/hero-section';
import OffersSection from '@/components/landing/offers-section';
import ProblemSection from '@/components/landing/problem-section';
import SolutionSection from '@/components/landing/solution-section';
import WhatYouGetSection from '@/components/landing/what-you-get-section';
import Footer from '@/components/layout/footer';
import Header from '@/components/layout/header';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AnnouncementBanner />
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <WhatYouGetSection />
        <OffersSection />
        <BenefitsSection />
        <GuaranteeSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
