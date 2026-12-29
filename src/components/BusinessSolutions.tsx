import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, ArrowRight, Instagram, Globe } from 'lucide-react';
import { SectionHeading } from './ui';

const WITHOUT_WEBSITE = [
  'Customers must search through older social media posts.',
  'Menu, prices and services may be difficult to find quickly.',
  'Important business information is scattered across apps.',
  'Customers may not know how to place a clear enquiry.',
  'Your business has less control over its online presentation.',
  'Offers and updates can be difficult to keep organized.',
];

const WITH_WEBSITE = [
  'Customers can explore everything calmly in one place.',
  'Products, menus and services are clearly presented.',
  'Customers can call or message your business directly.',
  'Menus, prices, offers and photos stay neatly organized.',
  'Your business gets its own branded online presence.',
  'Easy to share on Google Business Profile, WhatsApp and social media.',
];

export function BusinessSolutions() {
  const [focusView, setFocusView] = useState<'both' | 'without' | 'with'>('both');

  return (
    <section id="solutions" className="relative py-20 lg:py-28 bg-[#08090B] overflow-hidden">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[760px] rounded-full blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(255,53,72,0.09) 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Why It Matters"
            title={
              <>
                Social media is great.{' '}
                <span className="text-gradient-brand">
                  A website makes your business easier to explore.
                </span>
              </>
            }
            description="A website works alongside Instagram and WhatsApp as one organized home for your business."
          />

          {/* Interactive view switcher */}
          <div className="inline-flex self-start lg:self-end rounded-full border border-[#252832] bg-[#111318] p-1">
            {(
              [
                { id: 'both', label: 'Compare Both' },
                { id: 'without', label: 'Before' },
                { id: 'with', label: 'After' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFocusView(tab.id)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  focusView === tab.id ? 'text-white' : 'text-[#A4A7B1] hover:text-white'
                }`}
              >
                {focusView === tab.id && (
                  <motion.span
                    layoutId="solutionTabPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF3548] to-[#FF6B4A]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Grid */}
        <div
          className={`mt-12 grid gap-6 items-stretch ${
            focusView === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-3xl mx-auto'
          }`}
        >
          {/* Without Dedicated Website */}
          {(focusView === 'both' || focusView === 'without') && (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl border border-[#252832] bg-[#111318]/90 p-7 sm:p-9 flex flex-col"
            >
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/[0.06]">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-[#A4A7B1]">
                    <Instagram className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8E92A0]">
                      Current Setup
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#D8DAE2]">
                      Without a dedicated website
                    </h3>
                  </div>
                </div>
              </div>

              <ul className="mt-6 space-y-4 flex-1">
                {WITHOUT_WEBSITE.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[#A4A7B1]">
                    <AlertCircle className="h-5 w-5 shrink-0 text-[#6F7380] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-xs text-[#8E92A0]">
                Social media brings discovery — a website keeps details organized.
              </p>
            </motion.div>
          )}

          {/* With Professional Website */}
          {(focusView === 'both' || focusView === 'with') && (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="relative rounded-3xl border-glow bg-gradient-to-br from-[#191418] via-[#14161D] to-[#111318] p-7 sm:p-9 flex flex-col shadow-[0_24px_70px_rgba(255,53,72,0.08)]"
            >
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF3548] to-[#FF6B4A] text-white shadow-[0_8px_24px_rgba(255,53,72,0.35)]">
                    <Globe className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF6B4A]">
                      Recommended Upgrade
                    </span>
                    <h3 className="font-display text-xl font-bold text-white">
                      With a professional website
                    </h3>
                  </div>
                </div>
              </div>

              <ul className="mt-6 space-y-4 flex-1">
                {WITH_WEBSITE.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[#E6E8EE]">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#FF6B4A] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#FF3548]/25 bg-[#FF3548]/10 px-5 py-3.5">
                <p className="text-xs sm:text-sm font-medium text-[#F8F8FA]">
                  One clean link to place in your bio, WhatsApp &amp; Google profile.
                </p>
                <a
                  href="#preview"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('preview')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#FF8C73] hover:text-white transition-colors"
                >
                  See Examples
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
