import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Smartphone,
  Sparkles,
  MessageCircle,
  Rocket,
  Globe,
  Utensils,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const TRUST_INDICATORS = [
  { label: 'Mobile-friendly websites', icon: Smartphone },
  { label: 'Custom business designs', icon: Sparkles },
  { label: 'WhatsApp integration', icon: MessageCircle },
  { label: 'Live deployment support', icon: Rocket },
];

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden bg-[#08090B]"
    >
      {/* Background cinematic lighting & subtle grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
      <div className="pointer-events-none absolute inset-0 bg-noise" />
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] h-[540px] w-[540px] sm:h-[680px] sm:w-[680px] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(255,53,72,0.22) 0%, rgba(255,107,74,0.08) 45%, transparent 72%)' }}
      />
      <div
        className="pointer-events-none absolute bottom-[-160px] left-[-120px] h-[440px] w-[440px] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(255,107,74,0.12) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: Copy & CTAs */}
          <div className="lg:col-span-6 xl:col-span-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#D8DAE2] backdrop-blur-md mb-6"
            >
              <span className="h-2 w-2 rounded-full bg-[#FF3548] shadow-[0_0_10px_#FF3548]" />
              <span>GOPI WEBWORKS &middot; {SITE_CONFIG.shortLocation}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[2.55rem] sm:text-5xl lg:text-[3.7rem] xl:text-[4.1rem] font-bold leading-[1.06] tracking-[-0.03em] text-[#F8F8FA]"
            >
              Your Business.
              <br />
              <span className="text-gradient-brand">A Better Website.</span>
              <br />
              More Ways to Connect.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-[#A4A7B1]"
            >
              Modern, mobile-friendly websites that help your business look professional and connect with customers.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF3548] to-[#FF6B4A] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_35px_rgba(255,53,72,0.38)] transition-all duration-300 hover:shadow-[0_14px_42px_rgba(255,53,72,0.52)] hover:-translate-y-0.5 active:translate-y-0"
              >
                View My Work
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-[15px] font-semibold text-[#F8F8FA] backdrop-blur-md transition-all duration-300 hover:border-[#FF3548]/55 hover:bg-white/[0.07]"
              >
                Let&apos;s Build Your Website
                <ArrowUpRight className="h-4 w-4 text-[#FF6B4A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.36 }}
              className="mt-10 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-3.5"
            >
              {TRUST_INDICATORS.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 text-sm text-[#C8CBD4]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#FF6B4A]">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span>{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Founder portrait & floating website mockups */}
          <div className="lg:col-span-6 xl:col-span-6 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto max-w-[500px] lg:max-w-none"
            >
              {/* Subtle glowing orbital ring behind portrait */}
              <div className="pointer-events-none absolute -inset-4 rounded-[36px] border border-[#FF3548]/15" />
              <div className="pointer-events-none absolute inset-6 rounded-full bg-[#FF3548]/15 blur-3xl" />

              {/* Main Founder Portrait Frame */}
              <div className="relative rounded-[28px] p-[1px] bg-gradient-to-br from-[#FF3548]/55 via-white/10 to-[#FF6B4A]/30 shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
                <div className="relative overflow-hidden rounded-[27px] bg-[#111318] aspect-[4/4.35]">
                  <img
                    src={SITE_CONFIG.images.founderHero}
                    alt="Gopichand Digulla, Founder of GOPI WEBWORKS, in his dark studio workspace"
                    className="h-full w-full object-cover object-top"
                  />
                  {/* Bottom gradient blend for polished depth */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#08090B]/90 via-[#08090B]/30 to-transparent" />

                  {/* Subtle founder identity badge at bottom-left */}
                  <div className="absolute bottom-4 left-4 right-4 sm:right-auto flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0C0E13]/80 px-4 py-2.5 backdrop-blur-md">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FF3548]/20 text-[#FF3548] font-display font-bold text-sm">
                      GD
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white leading-tight">
                        {SITE_CONFIG.founderName}
                      </p>
                      <p className="text-[11px] text-[#A4A7B1]">
                        Founder &middot; Web Developer
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Website Mockup Chip — Top Left */}
              <div className="hidden sm:block absolute -left-6 lg:-left-10 top-10 animate-float-slow z-20">
                <div className="rounded-2xl border border-white/12 bg-[#12141B]/90 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl w-[190px]">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#F8F8FA]">
                      <Utensils className="h-3 w-3 text-[#E8B86D]" />
                      Restaurant Website
                    </span>
                    <span className="flex gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF3548]/80" />
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
                    </span>
                  </div>
                  <div className="overflow-hidden rounded-lg border border-white/10 aspect-[16/9]">
                    <img
                      src="/images/spice-courtyard-desktop.jpg"
                      alt="The Spice Courtyard restaurant demo preview"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Label — Top Right */}
              <div className="hidden sm:flex items-center gap-2 absolute -right-3 lg:-right-5 top-6 rounded-full border border-white/12 bg-[#12141B]/90 px-3.5 py-2 text-xs font-medium text-[#F8F8FA] shadow-2xl backdrop-blur-xl animate-float-slow-alt z-20">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF3548]/20 text-[#FF3548]">
                  <Smartphone className="h-3 w-3" />
                </span>
                Responsive Design
              </div>

              {/* Floating Website Mockup Chip — Bottom Right */}
              <div className="hidden sm:block absolute -right-4 lg:-right-8 bottom-14 animate-float-slow-alt z-20">
                <div className="rounded-2xl border border-white/12 bg-[#12141B]/90 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl w-[184px]">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Globe className="h-3 w-3 text-emerald-400" />
                    <span className="text-[10px] font-semibold text-[#F8F8FA]">
                      Business Online
                    </span>
                  </div>
                  <div className="overflow-hidden rounded-lg border border-white/10 aspect-[16/9]">
                    <img
                      src="/images/sweet-cravings-desktop.jpg"
                      alt="Sweet Cravings dessert café demo preview"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Mobile-friendly compact floating pills row */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:hidden">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#12141B] px-3 py-1.5 text-[11px] font-medium text-[#D8DAE2]">
                  <Smartphone className="h-3 w-3 text-[#FF3548]" /> Responsive Design
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#12141B] px-3 py-1.5 text-[11px] font-medium text-[#D8DAE2]">
                  <Utensils className="h-3 w-3 text-[#E8B86D]" /> Restaurant Websites
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#12141B] px-3 py-1.5 text-[11px] font-medium text-[#D8DAE2]">
                  <Globe className="h-3 w-3 text-emerald-400" /> Business Online
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
