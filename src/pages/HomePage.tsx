import { useEffect } from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import CommunitySection from '../components/CommunitySection';
import TestimonialsSection from '../components/TestimonialsSection';
import CareersSection from '../components/CareersSection';
import ContactCTA from '../components/ContactCTA';
import Footer from '../components/Footer';
import Chatbot from '../components/Chatbot';

export default function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <CommunitySection />
        <TestimonialsSection />
        <CareersSection />
        <ContactCTA />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
