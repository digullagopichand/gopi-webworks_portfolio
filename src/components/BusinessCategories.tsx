import { motion } from 'framer-motion';
import {
  Utensils,
  Coffee,
  Dumbbell,
  Shirt,
  Scissors,
  Store,
  Rocket,
  User,
} from 'lucide-react';
import { BUSINESS_CATEGORIES, type BusinessCategory } from '../data/categories';
import { SectionHeading } from './ui';

const ICON_MAP: Record<BusinessCategory['iconName'], React.ElementType> = {
  utensils: Utensils,
  coffee: Coffee,
  dumbbell: Dumbbell,
  shirt: Shirt,
  scissors: Scissors,
  store: Store,
  rocket: Rocket,
  user: User,
};

export function BusinessCategories() {
  return (
    <section id="categories" className="relative py-20 lg:py-24 bg-[#0B0C10] border-y border-white/[0.05] overflow-hidden">
      {/* Subtle Marquee Strip */}
      <div className="mb-14 overflow-hidden border-y border-white/[0.05] py-3.5 bg-[#08090B]/60">
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
          {[...BUSINESS_CATEGORIES, ...BUSINESS_CATEGORIES].map((cat, idx) => (
            <div
              key={`${cat.id}-${idx}`}
              className="inline-flex items-center gap-3 text-sm font-display font-medium uppercase tracking-[0.2em] text-[#8E92A0]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF3548]/80" />
              <span>{cat.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Who I Build For"
          title={
            <>
              Websites tailored for{' '}
              <span className="text-gradient-brand">real local businesses.</span>
            </>
          }
          description="Built around how customers actually browse and contact you."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {BUSINESS_CATEGORIES.map((category, index) => {
            const Icon = ICON_MAP[category.iconName];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.045 }}
                className="group relative rounded-2xl border border-[#252832] bg-[#13151B] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 overflow-hidden"
              >
                {/* Hover ambient glow */}
                <div
                  className="pointer-events-none absolute -top-16 -right-16 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25"
                  style={{ backgroundColor: category.accent }}
                />

                <div
                  className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: `${category.accent}18`,
                    color: category.accent,
                  }}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#F8F8FA] group-hover:text-white transition-colors">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A4A7B1]">
                  {category.shortDesc}
                </p>

                <div
                  className="mt-5 h-[2px] w-8 rounded-full transition-all duration-300 group-hover:w-16"
                  style={{ backgroundColor: category.accent }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
