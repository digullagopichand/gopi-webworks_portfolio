import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BusinessCategories } from './components/BusinessCategories';
import { BusinessSolutions } from './components/BusinessSolutions';
import { Projects } from './components/Projects';
import { InteractivePreview } from './components/InteractivePreview';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { WhyChooseAndTech } from './components/WhyChooseAndTech';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { About } from './components/About';
import { Contact, type ContactPrefill } from './components/Contact';
import { Footer } from './components/Footer';
import { type PricingPackage } from './data/pricing';
import { buildWhatsAppUrl } from './data/siteConfig';

export function App() {
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);

  // Subtle ambient cursor glow on desktop pointers only
  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!mediaQuery.matches) return;

    const handleMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  const handleSelectPackage = (pkg: PricingPackage) => {
    setContactPrefill({
      requirement: pkg.requirementPreset,
      budget: pkg.budgetPreset,
    });
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectBusinessType = (type: string) => {
    setContactPrefill((prev) => ({
      ...prev,
      businessType: type,
      requirement: `${type} website`,
    }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#08090B] text-[#F8F8FA] overflow-x-clip">
        {/* Subtle Desktop Cursor Ambient Glow */}
        {cursorPos && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden lg:block"
            style={{
              background: `radial-gradient(520px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(255, 53, 72, 0.055), transparent 65%)`,
            }}
          />
        )}

        <Navbar />

        <main>
          <Hero />
          <BusinessCategories />
          <BusinessSolutions />
          <Projects />
          <InteractivePreview onSelectBusinessType={handleSelectBusinessType} />
          <Services />
          <Process />
          <WhyChooseAndTech />
          <Pricing onSelectPackage={handleSelectPackage} />
          <FAQ />
          <About />
          <Contact prefill={contactPrefill} />
        </main>

        <Footer />

        {/* Subtle Floating WhatsApp Action */}
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with GOPI WEBWORKS on WhatsApp"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-xs sm:text-sm font-bold text-[#051B11] shadow-[0_12px_32px_rgba(16,185,129,0.35)] transition-all duration-300 hover:bg-emerald-400 hover:-translate-y-0.5"
        >
          <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </MotionConfig>
  );
}

export default App;
