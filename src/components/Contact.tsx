import { useState, useEffect, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  MapPin,
  Instagram,
  Github,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
} from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { SectionHeading } from './ui';

const BUSINESS_TYPES = [
  'Restaurant',
  'Café',
  'Gym',
  'Clothing Store',
  'Salon',
  'Local Business',
  'Startup',
  'Other',
];

const BUDGET_OPTIONS = [
  'Below ₹5,000',
  '₹5,000–₹10,000',
  '₹10,000–₹15,000',
  'Above ₹15,000',
  'Not sure yet',
];

export interface ContactPrefill {
  businessType?: string;
  requirement?: string;
  budget?: string;
}

export function Contact({ prefill }: { prefill?: ContactPrefill | null }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('Restaurant');
  const [requirement, setRequirement] = useState('');
  const [budget, setBudget] = useState('Not sure yet');
  const [message, setMessage] = useState('');

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.businessType) setBusinessType(prefill.businessType);
    if (prefill.requirement) setRequirement(prefill.requirement);
    if (prefill.budget) setBudget(prefill.budget);
  }, [prefill]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmittedUrl(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name.');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    if (!requirement.trim() && !message.trim()) {
      setError('Please briefly share your website requirement or message.');
      return;
    }

    setSubmitting(true);

    const formattedText = [
      'Hi Gopi, I visited GOPI WEBWORKS and would like to discuss a website for my business.',
      '',
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `Business Name: ${businessName.trim() || 'Not specified'}`,
      `Business Type: ${businessType}`,
      `Website Requirement: ${requirement.trim() || 'General business website'}`,
      `Budget Range: ${budget}`,
      message.trim() ? `Message: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = buildWhatsAppUrl(formattedText);

    setTimeout(() => {
      setSubmitting(false);
      setSubmittedUrl(waUrl);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }, 350);
  };

  const inputClass =
    'w-full rounded-xl border border-[#282C38] bg-[#0E1016] px-4 py-3 text-sm text-white placeholder-[#6D7280] outline-none transition-colors focus:border-[#FF3548]/70 focus:ring-2 focus:ring-[#FF3548]/15';

  return (
    <section id="contact" className="relative py-20 lg:py-28 bg-[#08090B] border-t border-white/[0.05] overflow-hidden">
      <div
        className="pointer-events-none absolute right-[-8%] bottom-0 h-[520px] w-[520px] rounded-full blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(255,53,72,0.14) 0%, transparent 72%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Contact Info */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Start Your Project"
              title={
                <>
                  Let&apos;s Build Something for{' '}
                  <span className="text-gradient-brand">Your Business.</span>
                </>
              }
              description="Share your business — starting from ₹3,000."
            />

            {/* Primary WhatsApp CTA */}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-[#051B11] shadow-[0_10px_30px_rgba(16,185,129,0.28)] transition-all hover:bg-emerald-400 hover:-translate-y-0.5"
            >
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp
            </a>

            {/* Contact Cards */}
            <div className="mt-8 space-y-3.5">
              {SITE_CONFIG.phones.map((ph) => (
                <a
                  key={ph.display}
                  href={ph.href}
                  className="flex items-center gap-4 rounded-2xl border border-[#252832] bg-[#111318] p-4 transition-colors hover:border-[#FF3548]/40"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF3548]/15 text-[#FF6B4A]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E92A0]">
                      {ph.label}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white">
                      {ph.display}
                    </p>
                  </div>
                </a>
              ))}

              <div className="flex items-start gap-4 rounded-2xl border border-[#252832] bg-[#111318] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-[#D8DAE2]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E92A0]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-[#E6E8EE]">
                    {SITE_CONFIG.location}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-[#252832] bg-[#111318] p-4 transition-colors hover:border-[#FF3548]/40"
                >
                  <Instagram className="h-4 w-4 text-[#FF6B4A] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#8E92A0]">
                      Instagram
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-white truncate">
                      {SITE_CONFIG.instagramHandle}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-[#252832] bg-[#111318] p-4 transition-colors hover:border-[#FF3548]/40"
                >
                  <Github className="h-4 w-4 text-white shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#8E92A0]">
                      GitHub
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-white truncate">
                      {SITE_CONFIG.githubHandle}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right: WhatsApp Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[#252832] bg-gradient-to-b from-[#141720] to-[#0F1117] p-6 sm:p-8 lg:p-9 shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
            >
              <div className="mb-6">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Project Enquiry
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#A4A7B1]">
                  Submitting opens a pre-filled WhatsApp chat directly with Gopichand.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#C8CBD4] mb-1.5">
                    Your Name <span className="text-[#FF3548]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rajesh Kumar"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-medium text-[#C8CBD4] mb-1.5">
                    Phone Number <span className="text-[#FF3548]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="contact-business" className="block text-xs font-medium text-[#C8CBD4] mb-1.5">
                    Business Name
                  </label>
                  <input
                    id="contact-business"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Café Aroma"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-type" className="block text-xs font-medium text-[#C8CBD4] mb-1.5">
                    Business Type
                  </label>
                  <select
                    id="contact-type"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className={inputClass}
                  >
                    {BUSINESS_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-[#111318]">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-requirement" className="block text-xs font-medium text-[#C8CBD4] mb-1.5">
                    Website Requirement
                  </label>
                  <input
                    id="contact-requirement"
                    type="text"
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    placeholder="e.g. Menu website with WhatsApp orders"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-budget" className="block text-xs font-medium text-[#C8CBD4] mb-1.5">
                    Budget Range
                  </label>
                  <select
                    id="contact-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className={inputClass}
                  >
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#111318]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#C8CBD4] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share any ideas, pages you need, or links to businesses you like..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Error Feedback */}
              {error && (
                <div
                  role="alert"
                  className="mt-4 flex items-center gap-2.5 rounded-xl border border-[#FF3548]/40 bg-[#FF3548]/10 px-4 py-3 text-xs sm:text-sm text-[#FF99A3]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Success Feedback */}
              {submittedUrl && (
                <div className="mt-4 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs sm:text-sm text-emerald-200 space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    Your WhatsApp enquiry is ready!
                  </div>
                  <p className="text-emerald-200/85">
                    If WhatsApp didn&apos;t open automatically, click the link below to send your pre-filled message directly.
                  </p>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-white underline underline-offset-4"
                  >
                    Open WhatsApp Enquiry
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF3548] to-[#FF6B4A] px-7 py-4 text-sm sm:text-[15px] font-semibold text-white shadow-[0_12px_34px_rgba(255,53,72,0.35)] transition-all hover:shadow-[0_16px_40px_rgba(255,53,72,0.5)] disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Preparing WhatsApp Message...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Let&apos;s Discuss Your Website
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
