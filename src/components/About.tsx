import { motion } from 'framer-motion';
import { MapPin, Github, Instagram, ArrowUpRight, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';

export function About() {
  return (
    <section id="about" className="relative py-20 lg:py-28 bg-[#0B0C10] border-t border-white/[0.05] overflow-hidden">
      <div
        className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(255,53,72,0.12) 0%, transparent 72%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Distinct Founder Studio Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[420px] rounded-[28px] p-[1px] bg-gradient-to-br from-[#FF3548]/45 via-white/10 to-white/5 shadow-[0_28px_80px_rgba(0,0,0,0.6)]">
              <div className="relative overflow-hidden rounded-[27px] bg-[#111318] aspect-[3/4]">
                <img
                  src={SITE_CONFIG.images.founderAbout}
                  alt="Gopichand Digulla — Founder of GOPI WEBWORKS"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#08090B]/95 via-[#08090B]/40 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-bold text-white leading-tight">
                      {SITE_CONFIG.founderName}
                    </p>
                    <p className="text-xs text-[#C8CBD4] mt-0.5">
                      Founder &middot; GOPI WEBWORKS
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[11px] font-medium text-[#E6E8EE] backdrop-blur-md">
                    <MapPin className="h-3 w-3 text-[#FF6B4A]" />
                    Hyderabad
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Genuine Founder Story */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF6B4A] mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF3548]" />
              About the Founder
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-bold leading-[1.1] text-white">
              Hi, I&apos;m <span className="text-gradient-brand">{SITE_CONFIG.founderShortName}.</span>
            </h2>
            <p className="mt-2 font-heading text-lg sm:text-xl font-medium text-[#D8DAE2]">
              The person behind GOPI WEBWORKS.
            </p>

            <div className="mt-6 space-y-3 text-base sm:text-[17px] leading-relaxed text-[#A4A7B1]">
              <p>
                Freelance web developer building clean, modern websites tailored to real local businesses — from restaurant menus to gyms and storefronts.
              </p>
            </div>

            {/* Founder Profile Card */}
            <div className="mt-8 rounded-2xl border border-[#252832] bg-[#12141B] p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8E92A0]">
                  Role
                </span>
                <p className="mt-1 text-sm font-medium text-white">
                  {SITE_CONFIG.role}
                </p>
              </div>
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8E92A0]">
                  Based In
                </span>
                <p className="mt-1 text-sm font-medium text-white">
                  {SITE_CONFIG.location}
                </p>
              </div>
            </div>

            {/* Actions & Socials */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF3548] to-[#FF6B4A] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(255,53,72,0.3)] transition-all hover:shadow-[0_12px_32px_rgba(255,53,72,0.45)] hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                Connect With Me
              </a>

              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-[#F8F8FA] transition-colors hover:border-white/30 hover:bg-white/[0.08]"
              >
                <Github className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 text-[#8E92A0]" />
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-[#F8F8FA] transition-colors hover:border-white/30 hover:bg-white/[0.08]"
              >
                <Instagram className="h-4 w-4 text-[#FF6B4A]" />
                {SITE_CONFIG.instagramHandle}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
