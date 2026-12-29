import { ArrowUp, Instagram, Github, MessageCircle, Phone } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { BrandLogo } from './ui';

const FOOTER_SERVICES = [
  'Website Design',
  'Digital Menu Websites',
  'WhatsApp Integration',
  'Online Ordering Interfaces',
  'Razorpay Integration',
  'Deployment Support',
];

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-[#060709] border-t border-white/[0.07] pt-16 pb-10">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06]">
          {/* Brand */}
          <div className="lg:col-span-4">
            <BrandLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A4A7B1]">
              Custom websites for local businesses. By {SITE_CONFIG.founderName}, Hyderabad.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#D8DAE2] transition-colors hover:border-emerald-400/50 hover:text-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#D8DAE2] transition-colors hover:border-[#FF6B4A]/50 hover:text-[#FF6B4A]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#D8DAE2] transition-colors hover:border-white/40 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#F8F8FA] mb-4">
              Navigate
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm text-[#A4A7B1] transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#F8F8FA] mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {FOOTER_SERVICES.map((svc) => (
                <li key={svc}>
                  <a
                    href="#services"
                    className="text-sm text-[#A4A7B1] transition-colors hover:text-white"
                  >
                    {svc}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#F8F8FA] mb-4">
              Contact
            </h4>
            <div className="space-y-3 text-sm text-[#A4A7B1]">
              {SITE_CONFIG.phones.map((ph) => (
                <a
                  key={ph.display}
                  href={ph.href}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#FF6B4A]" />
                  <span>{ph.display}</span>
                </a>
              ))}
              <p className="text-xs leading-relaxed text-[#8E92A0] pt-1">
                {SITE_CONFIG.location}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8E92A0]">
          <p>
            &copy; {year} {SITE_CONFIG.brandName}. Founded by {SITE_CONFIG.founderName}.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#D8DAE2] transition-colors hover:border-[#FF3548]/40 hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Subtle Giant Background Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none mt-8 text-center font-display font-bold uppercase tracking-[-0.04em] leading-none text-white/[0.03] text-[clamp(3.2rem,14vw,11rem)]"
        >
          LET&apos;S BUILD.
        </div>
      </div>
    </footer>
  );
}
