import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Eye,
  Monitor,
  Smartphone,
  X,
  CheckCircle2,
  ArrowUpRight,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectFilter,
  type ProjectItem,
} from '../data/projects';
import { SectionHeading } from './ui';

function BrowserFrame({
  url,
  image,
  alt,
  accentColor,
  label,
}: {
  url: string;
  image: string;
  alt: string;
  accentColor: string;
  label: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0D0F14] shadow-[0_22px_55px_rgba(0,0,0,0.55)]">
      {/* Browser chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] bg-[#141720] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/80" />
        </div>
        <div className="flex-1 max-w-[260px] truncate rounded-md bg-black/40 border border-white/[0.06] px-2.5 py-0.5 text-center text-[10px] font-medium text-[#9CA0AC]">
          {url}
        </div>
        <span
          className="h-2 w-2 rounded-full shrink-0"
          style={{ backgroundColor: accentColor }}
          aria-hidden="true"
        />
      </div>

      {/* Screenshot */}
      <div className="relative aspect-[16/9] overflow-hidden bg-[#0E1015]">
        <img
          src={image}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0A0C10]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
          {label}
        </span>
      </div>
    </div>
  );
}

function PhoneMockup({
  project,
  image,
}: {
  project: ProjectItem;
  image: string;
}) {
  const { mobileMockupSummary } = project;
  const themeStyles: Record<
    ProjectItem['mobileMockupSummary']['theme'],
    { bg: string; text: string; muted: string; btnBg: string; btnText: string; pillBg: string }
  > = {
    'dark-red': {
      bg: '#0C0D12',
      text: '#FFFFFF',
      muted: '#A4A7B1',
      btnBg: '#FF3548',
      btnText: '#FFFFFF',
      pillBg: 'rgba(255,53,72,0.16)',
    },
    'pastel-pink': {
      bg: '#FCF0F6',
      text: '#3F2220',
      muted: '#6E4B49',
      btnBg: '#4A2C2A',
      btnText: '#FFFFFF',
      pillBg: 'rgba(196,127,178,0.18)',
    },
    'warm-gold': {
      bg: '#111814',
      text: '#F7F3EB',
      muted: '#B5B8AF',
      btnBg: '#E8B86D',
      btnText: '#141915',
      pillBg: 'rgba(232,184,109,0.16)',
    },
    'stone-bronze': {
      bg: '#161310',
      text: '#F4EEE6',
      muted: '#BDB2A5',
      btnBg: '#C6A17B',
      btnText: '#161310',
      pillBg: 'rgba(198,161,123,0.16)',
    },
    'dark-amber': {
      bg: '#17120F',
      text: '#F7F1EA',
      muted: '#C0B0A1',
      btnBg: '#D49A6A',
      btnText: '#17120F',
      pillBg: 'rgba(212,154,106,0.16)',
    },
  };
  const s = themeStyles[mobileMockupSummary.theme];

  return (
    <div className="flex justify-center py-2">
      <div
        className="relative w-[224px] rounded-[30px] border-[6px] border-[#252936] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
        style={{ backgroundColor: s.bg }}
      >
        <div className="mx-auto mb-2 h-3.5 w-16 rounded-full bg-[#181B24]" />
        <div className="overflow-hidden rounded-[20px] border border-white/10">
          <div className="aspect-[16/10] overflow-hidden">
            <img
              src={image}
              alt={`${project.name} mobile layout preview`}
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="p-3.5 text-left" style={{ color: s.text }}>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] opacity-90">
              {mobileMockupSummary.brand}
            </p>
            <p className="mt-1.5 text-[11px] leading-snug" style={{ color: s.muted }}>
              {mobileMockupSummary.tagline}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1">
              {mobileMockupSummary.pills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full px-2 py-0.5 text-[9px] font-semibold"
                  style={{ backgroundColor: s.pillBg, color: s.text }}
                >
                  {pill}
                </span>
              ))}
            </div>
            <div
              className="mt-3 rounded-lg py-1.5 text-center text-[10px] font-bold"
              style={{ backgroundColor: s.btnBg, color: s.btnText }}
            >
              {mobileMockupSummary.cta}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All Projects');
  const [deviceView, setDeviceView] = useState<'desktop' | 'mobile'>('desktop');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeFilter === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === activeFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-20 lg:py-28 bg-[#0B0C10] border-t border-white/[0.05]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Featured Work & Concepts"
            title={
              <>
                Built to impress.{' '}
                <span className="text-gradient-brand">Designed for customers.</span>
              </>
            }
            description="Live demo websites and design concepts for local businesses."
          />

          {/* Desktop / Mobile preview toggle */}
          <div className="inline-flex self-start lg:self-end items-center gap-1 rounded-full border border-[#252832] bg-[#13151C] p-1">
            <button
              type="button"
              onClick={() => setDeviceView('desktop')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                deviceView === 'desktop'
                  ? 'bg-white text-[#08090B]'
                  : 'text-[#A4A7B1] hover:text-white'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              Desktop
            </button>
            <button
              type="button"
              onClick={() => setDeviceView('mobile')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                deviceView === 'mobile'
                  ? 'bg-white text-[#08090B]'
                  : 'text-[#A4A7B1] hover:text-white'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              Mobile Preview
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center gap-2">
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'border border-[#252832] bg-[#13151B] text-[#A4A7B1] hover:border-white/20 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF3548] to-[#FF6B4A] shadow-[0_6px_22px_rgba(255,53,72,0.3)]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>

        {/* Project Cards */}
        <motion.div layout className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const displayImage = project.screenshot ?? project.conceptImage ?? '/images/fashion-concept.jpg';
              const displayHost = project.liveDemoUrl
                ? project.liveDemoUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
                : `${project.id}.concept`;
              const spanFull = project.featured && index === 0 && activeFilter === 'All Projects';

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4 }}
                  className={`group relative rounded-3xl border border-[#252832] bg-gradient-to-b from-[#161922] to-[#101218] p-5 sm:p-6 transition-all duration-300 hover:border-white/20 overflow-hidden flex flex-col ${
                    spanFull ? 'lg:col-span-2 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center lg:p-7' : ''
                  }`}
                >
                  {/* Ambient hover wash */}
                  <div
                    className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full blur-[90px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ backgroundColor: project.surfaceTint }}
                  />

                  {/* Visual Frame */}
                  <div className={`relative z-10 ${spanFull ? 'lg:col-span-7' : ''}`}>
                    {deviceView === 'desktop' ? (
                      <BrowserFrame
                        url={displayHost}
                        image={displayImage}
                        alt={`${project.name} website preview screenshot`}
                        accentColor={project.accentColor}
                        label={project.statusLabel}
                      />
                    ) : (
                      <PhoneMockup project={project} image={displayImage} />
                    )}
                  </div>

                  {/* Details */}
                  <div className={`relative z-10 flex flex-col flex-1 ${spanFull ? 'lg:col-span-5 mt-6 lg:mt-0' : 'mt-6'}`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold"
                        style={{
                          backgroundColor: project.surfaceTint,
                          color: project.accentColor,
                        }}
                      >
                        {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-[#C8CBD4]">
                        {project.statusLabel === 'Demo Project' ? (
                          <Layers className="h-3 w-3 text-[#FF6B4A]" />
                        ) : (
                          <Sparkles className="h-3 w-3 text-amber-300" />
                        )}
                        {project.statusLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl sm:text-[1.65rem] font-bold text-white">
                      {project.name}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#A4A7B1]">
                      {project.shortDescription}
                    </p>

                    {/* Highlight pills */}
                    <div className="mt-4 mb-6 flex flex-wrap gap-2">
                      {project.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-[#D8DAE2]"
                        >
                          {h}
                        </span>
                      ))}
                    </div>

                    {/* Buttons */}
                    <div className="pt-5 border-t border-white/[0.06] flex flex-wrap items-center gap-3 mt-auto">
                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF3548] to-[#FF6B4A] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_8px_24px_rgba(255,53,72,0.28)] transition-all hover:shadow-[0_10px_28px_rgba(255,53,72,0.45)] hover:-translate-y-0.5"
                        >
                          Live Demo
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-[#A4A7B1]">
                          Concept Preview
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F8F8FA] transition-colors hover:border-white/30 hover:bg-white/[0.08]"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#FF6B4A]" />
                        View Project Details
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Honest upcoming concept note */}
        <p className="mt-8 text-center text-xs text-[#8E92A0]">
          All items above are <span className="text-[#C8CBD4]">Demo Projects</span> or <span className="text-[#C8CBD4]">Design Concepts</span>.
        </p>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[#2C303D] bg-[#101218] shadow-2xl"
            >
              {/* Header Bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#101218]/92 px-6 py-4 backdrop-blur-xl">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="h-3 w-3 rounded-full shrink-0"
                    style={{ backgroundColor: selectedProject.accentColor }}
                  />
                  <div className="truncate">
                    <h3 id="project-modal-title" className="font-display text-lg font-bold text-white truncate">
                      {selectedProject.name}
                    </h3>
                    <p className="text-xs text-[#A4A7B1]">
                      {selectedProject.category} &middot; {selectedProject.statusLabel}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.1] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-8">
                {/* Preview Image */}
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#08090B]">
                  <img
                    src={selectedProject.screenshot ?? selectedProject.conceptImage}
                    alt={`${selectedProject.name} full preview`}
                    className="w-full h-auto max-h-[420px] object-cover object-top"
                  />
                </div>

                {/* Narrative Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-2xl border border-white/[0.07] bg-[#151821] p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF6B4A]">
                      Business Type
                    </span>
                    <p className="mt-2 text-sm font-medium text-white">
                      {selectedProject.businessType}
                    </p>

                    <span className="mt-5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF6B4A]">
                      Problem It Addresses
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-[#A4A7B1]">
                      {selectedProject.problem}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/[0.07] bg-[#151821] p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-400">
                      Proposed Solution
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-[#D8DAE2]">
                      {selectedProject.solution}
                    </p>

                    <span className="mt-5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF6B4A]">
                      Visual Design Approach
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-[#A4A7B1]">
                      {selectedProject.designApproach}
                    </p>
                  </div>
                </div>

                {/* Main Features */}
                <div>
                  <h4 className="font-display text-lg font-bold text-white mb-4">
                    Main Features Included
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedProject.features.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-2.5 text-sm text-[#D8DAE2]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: selectedProject.accentColor }} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Modal Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/[0.08]">
                  <p className="text-xs text-[#8E92A0]">
                    Want a website styled like <strong className="text-white">{selectedProject.name}</strong> for your own business?
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    {selectedProject.liveDemoUrl && (
                      <a
                        href={selectedProject.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/[0.1] transition-colors"
                      >
                        Open Live Demo
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProject(null);
                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF3548] to-[#FF6B4A] px-5 py-2.5 text-sm font-semibold text-white shadow-lg"
                    >
                      Request Something Similar
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
