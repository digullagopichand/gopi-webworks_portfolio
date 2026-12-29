import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Utensils,
  Dumbbell,
  Coffee,
  Shirt,
  Scissors,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  Lock,
} from 'lucide-react';
import { INTERACTIVE_PREVIEWS, type InteractivePreviewTab } from '../data/categories';
import { SectionHeading } from './ui';

const TAB_ICON: Record<InteractivePreviewTab['id'], React.ElementType> = {
  restaurant: Utensils,
  gym: Dumbbell,
  cafe: Coffee,
  clothing: Shirt,
  salon: Scissors,
};

export function InteractivePreview({
  onSelectBusinessType,
}: {
  onSelectBusinessType?: (type: string) => void;
}) {
  const [activeId, setActiveId] = useState<InteractivePreviewTab['id']>('restaurant');
  const current = INTERACTIVE_PREVIEWS.find((t) => t.id === activeId) ?? INTERACTIVE_PREVIEWS[0];

  const handleRequestSimilar = () => {
    const labelMap: Record<InteractivePreviewTab['id'], string> = {
      restaurant: 'Restaurant',
      gym: 'Gym',
      cafe: 'Café',
      clothing: 'Clothing Store',
      salon: 'Salon',
    };
    onSelectBusinessType?.(labelMap[current.id]);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="preview" className="relative py-20 lg:py-28 bg-[#08090B] overflow-hidden">
      <div
        className="pointer-events-none absolute top-24 right-[-10%] h-[500px] w-[500px] rounded-full blur-[140px] opacity-20 transition-colors duration-700"
        style={{ backgroundColor: current.accentHex }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Interactive Preview"
          title={
            <>
              Imagine Your Business{' '}
              <span className="text-gradient-brand">With Its Own Website.</span>
            </>
          }
          description="Pick your category to preview your website layout, colors and key features."
          align="center"
        />

        {/* Category Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {INTERACTIVE_PREVIEWS.map((tab) => {
            const Icon = TAB_ICON[tab.id];
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'border border-[#252832] bg-[#12141B] text-[#A4A7B1] hover:border-white/20 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="interactiveTabPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF3548] to-[#FF6B4A] shadow-[0_8px_24px_rgba(255,53,72,0.32)]"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Preview Workbench */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 rounded-[28px] border border-[#252832] bg-[#101218] p-5 sm:p-7 lg:p-9 shadow-[0_30px_90px_rgba(0,0,0,0.55)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left: Mini Browser Mockup */}
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0A0C10] shadow-2xl">
                  {/* Browser Bar */}
                  <div className="flex items-center gap-3 border-b border-white/[0.08] bg-[#161923] px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/80" />
                    </div>
                    <div className="flex-1 flex items-center justify-center gap-1.5 rounded-md bg-black/45 border border-white/[0.06] px-3 py-1 text-[11px] text-[#B4B8C4]">
                      <Lock className="h-3 w-3 text-emerald-400" />
                      <span className="truncate">https://{current.domain}</span>
                    </div>
                    <span className="hidden sm:inline text-[10px] font-medium uppercase tracking-wider text-[#8E92A0]">
                      {current.isLiveDemoScreenshot ? 'Demo Build' : 'Concept'}
                    </span>
                  </div>

                  {/* Mockup Viewport */}
                  <div className="relative aspect-[16/9.5] overflow-hidden" style={{ backgroundColor: current.bgPreview }}>
                    <img
                      src={current.image}
                      alt={current.imageAlt}
                      className="h-full w-full object-cover object-top"
                    />

                    {/* For photography-based concepts (clothing / salon), render tasteful editorial overlay mockup UI */}
                    {!current.isLiveDemoScreenshot && (
                      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex flex-col justify-between p-5 sm:p-8">
                        <div className="flex items-center justify-between">
                          <span
                            className="font-display text-xs sm:text-sm font-bold tracking-[0.2em] uppercase"
                            style={{ color: current.accentHex }}
                          >
                            {current.brandName}
                          </span>
                          <div className="hidden sm:flex items-center gap-4 text-[11px] text-white/80">
                            <span>Collections</span>
                            <span>About</span>
                            <span>Contact</span>
                          </div>
                        </div>

                        <div className="max-w-xs sm:max-w-sm">
                          <p
                            className="text-[10px] font-semibold uppercase tracking-[0.2em]"
                            style={{ color: current.accentHex }}
                          >
                            Concept Storefront
                          </p>
                          <h4 className="mt-1.5 font-display text-xl sm:text-3xl font-bold text-white leading-tight">
                            {current.brandName}
                          </h4>
                          <p className="mt-2 text-xs sm:text-sm text-white/80 leading-relaxed line-clamp-2">
                            {current.headline}
                          </p>
                          <span
                            className="mt-4 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold"
                            style={{ backgroundColor: current.accentHex, color: '#111111' }}
                          >
                            {current.ctaText}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Color Palette Preview */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.06] bg-[#141720]/80 px-4 py-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#9A9EAA]">
                    Suggested Palette Direction
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    {current.palette.map((swatch) => (
                      <div key={swatch.hex} className="flex items-center gap-2">
                        <span
                          className="h-5 w-5 rounded-full border border-white/20 shadow-inner"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span className="text-xs text-[#D8DAE2]">{swatch.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Narrative, Features & Benefits */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="inline-flex self-start items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#FF6B4A]">
                  <Sparkles className="h-3 w-3" />
                  {current.label} Website Concept
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-[1.75rem] font-bold leading-snug text-white">
                  {current.headline}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#A4A7B1]">
                  {current.description}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8E92A0] mb-2.5">
                      Suggested Features
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {current.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-xs sm:text-[13px] text-[#E2E4EC]">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: current.accentHex }} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8E92A0] mb-2.5">
                      How It Helps Your Business
                    </h4>
                    <ul className="space-y-1.5">
                      {current.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2 text-xs sm:text-[13px] text-[#A4A7B1]">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: current.accentHex }}
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleRequestSimilar}
                  className="mt-7 inline-flex self-start items-center gap-2 rounded-full bg-gradient-to-r from-[#FF3548] to-[#FF6B4A] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(255,53,72,0.3)] transition-all hover:shadow-[0_12px_34px_rgba(255,53,72,0.45)] hover:-translate-y-0.5"
                >
                  Build a {current.label} Website
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
