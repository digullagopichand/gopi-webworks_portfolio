import { motion } from 'framer-motion';
import {
  Sparkles,
  Smartphone,
  MessageCircle,
  BadgeCheck,
  Layers,
  TrendingUp,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from '../data/services';
import { SectionHeading } from './ui';

const ICON_MAP: Record<WhyChooseItem['iconName'], React.ElementType> = {
  sparkles: Sparkles,
  smartphone: Smartphone,
  messageCircle: MessageCircle,
  badgeCheck: BadgeCheck,
  layers: Layers,
  trendingUp: TrendingUp,
};

export function WhyChooseAndTech() {
  return (
    <section className="relative py-20 lg:py-28 bg-[#0B0C10] border-t border-white/[0.05]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why GOPI WEBWORKS"
          title={
            <>
              A Website Built{' '}
              <span className="text-gradient-brand">Around Your Business.</span>
            </>
          }
          description="Simple process. Clear pricing. Zero tech jargon."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`${item.span} group relative overflow-hidden rounded-3xl border border-[#252832] bg-gradient-to-br from-[#161922] to-[#101218] p-7 transition-all duration-300 hover:border-[#FF3548]/40`}
              >
                <div className="pointer-events-none absolute -right-12 -bottom-12 h-36 w-36 rounded-full bg-[#FF3548]/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#FF3548]/12 text-[#FF6B4A]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8E92A0]">
                    {item.eyebrow}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl sm:text-2xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-xl text-sm sm:text-[15px] leading-relaxed text-[#A4A7B1]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
