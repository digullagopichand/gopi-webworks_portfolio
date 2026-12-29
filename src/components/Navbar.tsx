import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { useActiveSection, useScrolled } from '../hooks/useScrollState';
import { BrandLogo } from './ui';

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrolled(28);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[#08090B]/85 backdrop-blur-xl border-b border-white/[0.07] shadow-[0_10px_30px_rgba(0,0,0,0.4)]'
            : 'py-5 bg-gradient-to-b from-[#08090B]/90 via-[#08090B]/50 to-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between gap-4" aria-label="Main navigation">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#home');
              }}
              className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3548] rounded-xl"
            >
              <BrandLogo />
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#111318]/75 p-1.5 backdrop-blur-md">
              {NAV_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    className={`relative px-3.5 py-1.5 text-[13px] font-medium transition-colors rounded-full ${
                      isActive ? 'text-white' : 'text-[#A4A7B1] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white/[0.1] border border-white/[0.08]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Right Controls */}
            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <div className="hidden xl:inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                Available
              </div>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#contact');
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF3548] to-[#FF6B4A] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_6px_24px_rgba(255,53,72,0.32)] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(255,53,72,0.5)] hover:-translate-y-0.5 active:translate-y-0"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#111318]/90 text-white transition-colors hover:border-[#FF3548]/50"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-[320px] bg-[#0E1015] border-l border-[#252832] flex flex-col shadow-2xl"
              aria-label="Mobile navigation drawer"
            >
              <div className="flex items-center justify-between px-5 py-5 border-b border-white/[0.06]">
                <BrandLogo compact />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#F8F8FA]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-6">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {SITE_CONFIG.availabilityText}
                </div>

                <ul className="space-y-1.5">
                  {NAV_LINKS.map((item, idx) => {
                    const isActive = activeId === item.id;
                    return (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                      >
                        <a
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkClick(item.href);
                          }}
                          className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                            isActive
                              ? 'bg-[#FF3548]/15 text-white border border-[#FF3548]/30'
                              : 'text-[#A4A7B1] hover:bg-white/[0.04] hover:text-white'
                          }`}
                        >
                          <span>{item.label}</span>
                          {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#FF3548]" />}
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>

              <div className="p-5 border-t border-white/[0.06] space-y-3">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('#contact');
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF3548] to-[#FF6B4A] px-4 py-3 text-sm font-semibold text-white shadow-lg"
                >
                  Let&apos;s Talk
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-[#F8F8FA] hover:bg-white/[0.08] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  Chat on WhatsApp
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
