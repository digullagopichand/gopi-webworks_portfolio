import { motion } from 'framer-motion';
import {
  Palette,
  Globe,
  Utensils,
  MessageCircle,
  ShoppingBag,
  CreditCard,
  LayoutDashboard,
  Rocket,
  Server,
  Wrench,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/services';
import { SectionHeading } from './ui';

const ICON_MAP: Record<ServiceItem['iconName'], React.ElementType> = {
  palette: Palette,
  globe: Globe,
  utensils: Utensils,
  message: MessageCircle,
  shoppingBag: ShoppingBag,
  creditCard: CreditCard,
  layoutDashboard: LayoutDashboard,
  rocket: Rocket,
  server: Server,
  wrench: Wrench,
};

export function Services() {
  return (
    <section id="services" className="relative py-20 lg:py-28 bg-[#0B0C10] border-t border-white/[0.05]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Services"
            title={
              <>
                Everything Your Business Needs{' '}
                <span className="text-gradient-brand">to Get Online.</span>
              </>
            }
            description="Everything you need to go live — pick only what fits today."
          />
          <p className="max-w-xs text-xs leading-relaxed text-[#8E92A0] border-l border-[#FF3548]/40 pl-4">
            Features depend on your selected package.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            const isHighlighted = index === 0 || index === 9;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.06 }}
                className={`group relative rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col ${
                  index === 9
                    ? 'md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:justify-between border-[#252832] bg-gradient-to-r from-[#161922] via-[#13151B] to-[#191316]'
                    : isHighlighted
                    ? 'border-[#FF3548]/30 bg-gradient-to-br from-[#1B1418] to-[#12141B]'
                    : 'border-[#252832] bg-[#13151B] hover:border-[#FF3548]/35'
                }`}
              >
                <div className={index === 9 ? 'lg:flex lg:items-center lg:gap-6 max-w-3xl' : ''}>
                  <div className="flex items-center justify-between gap-3 mb-5 lg:mb-0">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#FF3548]/12 text-[#FF6B4A] transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </span>
                    {index !== 9 && (
                      <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9A9EAA]">
                        {service.tag}
                      </span>
                    )}
                  </div>

                  <div className={index === 9 ? 'mt-4 lg:mt-0' : 'mt-5'}>
                    <div className="flex items-center gap-3">
                      <h3 className="font-display text-lg font-bold text-[#F8F8FA] group-hover:text-white">
                        {service.title}
                      </h3>
                      {index === 9 && (
                        <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9A9EAA]">
                          {service.tag}
                        </span>
                      )}
                    </div>
                    <p className={`mt-2 text-sm leading-relaxed text-[#A4A7B1] ${service.note && index !== 9 ? 'mb-4' : ''}`}>
                      {service.description}
                    </p>
                  </div>
                </div>

                {service.note && (
                  <p
                    className={`text-[11px] leading-relaxed text-[#8E92A0] ${
                      index === 9
                        ? 'mt-4 lg:mt-0 lg:max-w-xs lg:text-right border-t lg:border-t-0 lg:border-l border-white/[0.08] pt-3 lg:pt-0 lg:pl-6'
                        : 'pt-3 border-t border-white/[0.06] mt-auto'
                    }`}
                  >
                    {service.note}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
