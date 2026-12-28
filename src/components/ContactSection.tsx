import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticWrap, Reveal } from './InteractionPrimitives';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Fallback: no-op if clipboard permission is blocked
    }
  };

  return (
    <footer
      id="contact"
      className="ambient-radial-closing bg-[#10131C] pt-24 pb-12 text-[#F5F5F2] sm:pt-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-3xl">
          <p className="text-sm font-semibold text-[#FF7139]">
            07. Contact
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#F5F5F2]">
            Have a Challenge Worth Solving?
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A6ABB8] sm:text-lg">
            I&apos;m always interested in connecting with people, exploring
            opportunities, and working on ideas that create meaningful impact.
          </p>
        </Reveal>

        {/* Primary direct action bar */}
        <Reveal delay={0.08} className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticWrap>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#FF7139] px-6 py-3.5 text-sm font-semibold text-[#10131C] transition-colors hover:bg-[#FFB45C]"
            >
              <Mail className="h-4 w-4" />
              <span>Email Nithin Babu</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </MagneticWrap>
          <MagneticWrap strength={0.12}>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-[#F5F5F2]/20 px-6 py-3.5 text-sm font-semibold text-[#F5F5F2] transition-colors hover:border-[#F5F5F2]/60 hover:bg-[#F5F5F2]/5"
            >
              <Download className="h-4 w-4 text-[#FFB45C]" />
              <span>Download Resume</span>
            </a>
          </MagneticWrap>
        </Reveal>

        {/* Direct contact details row — clean editorial hairlines */}
        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-[#F5F5F2]/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Email */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#A6ABB8]">Email</p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="block truncate font-display text-base font-semibold text-[#F5F5F2] transition-colors hover:text-[#FF7139]"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.email, 'email')}
              className="inline-flex items-center gap-1.5 text-xs text-[#A6ABB8] transition-colors hover:text-[#FFB45C]"
            >
              {copiedField === 'email' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#FF7139]" />
                  <span className="text-[#FF7139]">Copied email</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy address</span>
                </>
              )}
            </button>
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#A6ABB8]">Phone</p>
            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-1.5 font-display text-base font-semibold tabular-nums text-[#F5F5F2] transition-colors hover:text-[#FF7139]"
            >
              <Phone className="h-3.5 w-3.5 text-[#A6ABB8]" />
              <span>{PROFILE.phone}</span>
            </a>
            <div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                className="inline-flex items-center gap-1.5 text-xs text-[#A6ABB8] transition-colors hover:text-[#FFB45C]"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#FF7139]" />
                    <span className="text-[#FF7139]">Copied number</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy number</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* LinkedIn */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#A6ABB8]">LinkedIn</p>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-display text-base font-semibold text-[#F5F5F2] transition-colors hover:text-[#FF7139]"
            >
              <Linkedin className="h-4 w-4 text-[#FFB45C]" />
              <span>nithin-babu-tirumalasetty</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <p className="text-xs text-[#A6ABB8]">Connect professionally</p>
          </div>

          {/* GitHub */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#A6ABB8]">GitHub</p>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-display text-base font-semibold text-[#F5F5F2] transition-colors hover:text-[#FF7139]"
            >
              <Github className="h-4 w-4 text-[#FFB45C]" />
              <span>Nithinbabu114</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <p className="text-xs text-[#A6ABB8]">AD_GUARD_PRO_2 &amp; CRM</p>
          </div>
        </div>

        {/* Quiet bottom line */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#F5F5F2]/10 pt-6 text-xs text-[#A6ABB8] sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {PROFILE.fullName} · {PROFILE.location}
          </p>
          <a
            href="#hero"
            className="font-medium text-[#A6ABB8] transition-colors hover:text-[#FF7139]"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
