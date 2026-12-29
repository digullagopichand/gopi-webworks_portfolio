import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCenter ? 'mx-auto text-center max-w-3xl' : 'max-w-3xl'} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF6B4A] mb-5 ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF3548]" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold leading-[1.12] tracking-tight text-[#F8F8FA]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#A4A7B1]">
          {description}
        </p>
      )}
    </motion.div>
  );
}

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none group">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#FF3548]/35 bg-gradient-to-br from-[#FF3548]/20 to-[#111318] shadow-[0_0_24px_rgba(255,53,72,0.18)] transition-transform duration-300 group-hover:scale-105">
        <span className="font-display text-sm font-bold tracking-tighter text-white">
          <span className="text-[#FF3548]">&lt;</span>
          G
          <span className="text-[#FF6B4A]">/&gt;</span>
        </span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] sm:text-base font-bold tracking-[0.06em] text-[#F8F8FA]">
          GOPI <span className="text-gradient-brand">WEBWORKS</span>
        </span>
        {!compact && (
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#A4A7B1]">
            Digital Studio
          </span>
        )}
      </span>
    </span>
  );
}
