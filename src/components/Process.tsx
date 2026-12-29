import { motion } from 'framer-motion';
import { Ear, Map, Code2, CheckCircle2, Send, LifeBuoy } from 'lucide-react';
import { PROCESS_STEPS, type ProcessStep } from '../data/services';
import { SectionHeading } from './ui';

const ICON_MAP: Record<ProcessStep['iconName'], React.ElementType> = {
  ear: Ear,
  map: Map,
  code: Code2,
  checkCircle: CheckCircle2,
  send: Send,
  lifeBuoy: LifeBuoy,
};

export function Process() {
  return (
    <section id="process" className="relative py-20 lg:py-28 bg-[#08090B] overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF3548]/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How I Work"
          title={
            <>
              From an Idea to a{' '}
              <span className="text-gradient-brand">Live Website.</span>
            </>
          }
          description="Six clear steps. No tech jargon."
          align="center"
        />

        {/* 6-step responsive timeline */}
        <div className="relative mt-16">
          {/* Desktop horizontal connector accent on top row */}
          <div className="hidden lg:block absolute top-[54px] left-[8%] right-[8%] h-px bg-gradient-to-r from-[#FF3548]/10 via-[#FF3548]/45 to-[#FF6B4A]/10 pointer-events-none" />

          {/* Mobile vertical connector line */}
          <div className="lg:hidden absolute top-4 bottom-4 left-[27px] w-px bg-gradient-to-b from-[#FF3548]/60 via-[#FF6B4A]/40 to-transparent pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = ICON_MAP[item.iconName];
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="relative flex lg:flex-col gap-5 lg:gap-0 pl-0 group"
                >
                  {/* Step Marker */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#FF3548]/35 bg-[#12141B] text-[#FF6B4A] shadow-[0_0_24px_rgba(255,53,72,0.14)] transition-all duration-300 group-hover:scale-105 group-hover:bg-gradient-to-br group-hover:from-[#FF3548] group-hover:to-[#FF6B4A] group-hover:text-white lg:mb-6">
                    <Icon className="h-5 w-5" />
                  </div>

                  {/* Card Content */}
                  <div className="flex-1 rounded-2xl border border-[#252832] bg-[#12141A] p-6 transition-all duration-300 group-hover:border-[#FF3548]/35 group-hover:bg-[#151822]">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B4A]">
                        Step {item.step}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A4A7B1]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
