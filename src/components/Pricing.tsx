import { motion } from 'framer-motion';
import { Check, ArrowUpRight, Info } from 'lucide-react';
import { PRICING_PACKAGES, PRICING_NOTE, type PricingPackage } from '../data/pricing';
import { SectionHeading } from './ui';

interface PricingProps {
  onSelectPackage: (pkg: PricingPackage) => void;
}

export function Pricing({ onSelectPackage }: PricingProps) {
  return (
    <section id="pricing" className="relative py-20 lg:py-28 bg-[#0B0C10] overflow-hidden">
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-[480px] w-[720px] rounded-full blur-[150px]"
        style={{ background: 'radial-gradient(circle, rgba(255,53,72,0.1) 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Transparent Packages"
          title={
            <>
              Simple Packages.{' '}
              <span className="text-gradient-brand">Clear Features.</span>
            </>
          }
          description="One-time build packages — no forced monthly subscriptions."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PRICING_PACKAGES.map((pkg, idx) => {
            const isHighlighted = Boolean(pkg.recommended);
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`relative rounded-3xl p-7 sm:p-8 flex flex-col transition-all duration-300 hover:-translate-y-1.5 ${
                  isHighlighted
                    ? 'border-glow bg-gradient-to-b from-[#1E1418] via-[#151720] to-[#11131A] shadow-[0_28px_80px_rgba(255,53,72,0.14)] lg:-my-3 lg:py-11'
                    : 'border border-[#252832] bg-[#12141B] hover:border-white/20'
                }`}
              >
                {isHighlighted && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF3548] to-[#FF6B4A] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-lg whitespace-nowrap">
                    Balanced Starting Point
                  </span>
                )}

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A4A7B1]">
                    {pkg.idealFor}
                  </p>
                </div>

                <div className="mt-6 pb-6 border-b border-white/[0.08]">
                  <span className="block text-xs font-medium uppercase tracking-[0.15em] text-[#9A9EAA]">
                    {pkg.pricePrefix}
                  </span>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span
                      className={`font-display text-4xl sm:text-[2.75rem] font-bold tracking-tight ${
                        isHighlighted ? 'text-gradient-brand' : 'text-white'
                      }`}
                    >
                      {pkg.price}
                    </span>
                    <span className="text-xs text-[#8E92A0]">one-time build</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 flex-1">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#DCE0E8]">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          isHighlighted
                            ? 'bg-[#FF3548]/20 text-[#FF6B4A]'
                            : 'bg-white/[0.07] text-[#C8CBD4]'
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={2.7} />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 ${
                    isHighlighted
                      ? 'bg-gradient-to-r from-[#FF3548] to-[#FF6B4A] text-white shadow-[0_10px_28px_rgba(255,53,72,0.35)] hover:shadow-[0_14px_34px_rgba(255,53,72,0.5)]'
                      : 'border border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.1] hover:border-white/30'
                  }`}
                >
                  {pkg.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Honest Pricing Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mt-10 mx-auto max-w-4xl flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-[#12141B]/80 px-5 py-4 text-xs sm:text-[13px] leading-relaxed text-[#A4A7B1]"
        >
          <Info className="h-4 w-4 shrink-0 text-[#FF6B4A] mt-0.5" />
          <p>{PRICING_NOTE}</p>
        </motion.div>
      </div>
    </section>
  );
}
