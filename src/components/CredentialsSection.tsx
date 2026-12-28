import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Download, ExternalLink, FileText, GraduationCap, Maximize2, X } from 'lucide-react';
import { AWARDS, CERTIFICATIONS, EDUCATION } from '../data/portfolio';
import { Reveal } from './InteractionPrimitives';

interface ModalMedia {
  title: string;
  subtitle: string;
  type: 'image' | 'pdf';
  src: string;
}

export function CredentialsSection() {
  const [modalMedia, setModalMedia] = useState<ModalMedia | null>(null);

  useEffect(() => {
    if (!modalMedia) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalMedia(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalMedia]);

  const icisas = AWARDS[0];
  const mgu = AWARDS[1];

  return (
    <section
      id="credentials"
      className="bg-[#F4F2ED] py-20 text-[#10131C] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-[#10131C]/12 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[#C84E1D]">
              06. Education &amp; Recognition
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-tight tracking-[-0.025em] text-[#10131C]">
              Academic Foundation &amp; Verified Proof
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#525866]">
            Select any award image or official certificate to inspect the full
            document.
          </p>
        </Reveal>

        {/* Award spotlight with REAL photos */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#C84E1D]">
                <Award className="h-4 w-4" />
                <span>International Recognition</span>
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-[#10131C] sm:text-3xl">
                {icisas.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#2F3542]">
                {icisas.venue}
              </p>
              <p className="mt-1 text-xs text-[#525866]">{icisas.date}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#3D4352]">
                {icisas.detail}
              </p>
              {icisas.paperTitle && (
                <div className="mt-5 border-t border-[#10131C]/12 pt-4">
                  <p className="text-xs font-medium text-[#525866]">
                    Awarded paper
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-[#10131C]">
                    &ldquo;{icisas.paperTitle}&rdquo;
                  </p>
                </div>
              )}
            </div>

            {/* Second conference recognition */}
            <div className="mt-8 rounded-xl border border-[#10131C]/10 bg-[#EBE8E1] p-5">
              <p className="text-xs font-semibold text-[#525866]">
                Conference Presentation
              </p>
              <h4 className="mt-1.5 font-display text-lg font-bold text-[#10131C]">
                {mgu.title}
              </h4>
              <p className="mt-1 text-sm text-[#3D4352]">{mgu.venue}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#525866]">
                {mgu.detail}
              </p>
            </div>
          </Reveal>

          {/* Real award ceremony photo + certificate side-by-side */}
          <Reveal delay={0.08} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {icisas.photoUrl && (
              <button
                type="button"
                onClick={() =>
                  setModalMedia({
                    title: 'ICISAS 2025 — Award Ceremony',
                    subtitle: 'Best Presenter Award · Curtin University Dubai (22–23 Feb 2025)',
                    type: 'image',
                    src: icisas.photoUrl!,
                  })
                }
                className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#10131C]/12 bg-[#E5E2DA] text-left"
              >
                <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden">
                  <img
                    src={icisas.photoUrl}
                    alt="Tirumalasetty Nithin Babu receiving the Best Presenter Award at ICISAS 2025, Curtin University Dubai"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10131C]/75 via-[#10131C]/10 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-[#F5F5F2]">
                    <div>
                      <p className="text-xs font-semibold">Award Ceremony</p>
                      <p className="text-[11px] text-[#F5F5F2]/80">
                        Curtin University Dubai
                      </p>
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#10131C]/70 backdrop-blur-sm">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            )}

            {icisas.certificateUrl && (
              <button
                type="button"
                onClick={() =>
                  setModalMedia({
                    title: 'ICISAS 2025 — Official Certificate',
                    subtitle: 'Screw Defect Detection using Xception Algorithm for Better Accuracy',
                    type: 'image',
                    src: icisas.certificateUrl!,
                  })
                }
                className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#10131C]/12 bg-[#E5E2DA] text-left"
              >
                <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden">
                  <img
                    src={icisas.certificateUrl}
                    alt="Official Best Presenter Award certificate from ICISAS 2025, Curtin University Dubai"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10131C]/75 via-[#10131C]/10 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-[#F5F5F2]">
                    <div>
                      <p className="text-xs font-semibold">Award Certificate</p>
                      <p className="text-[11px] text-[#F5F5F2]/80">
                        ICISAS 2025 · Click to enlarge
                      </p>
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#10131C]/70 backdrop-blur-sm">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            )}
          </Reveal>
        </div>

        {/* Education & Certifications editorial split */}
        <div className="mt-16 grid grid-cols-1 gap-12 border-t border-[#10131C]/12 pt-14 lg:grid-cols-12">
          {/* Education column */}
          <Reveal className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#525866]">
              <GraduationCap className="h-4 w-4 text-[#C84E1D]" />
              <span>Education</span>
            </p>
            <div className="mt-5 divide-y divide-[#10131C]/12">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="py-5 first:pt-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3
                      className={`font-display font-bold text-[#10131C] ${
                        edu.primary ? 'text-xl' : 'text-base'
                      }`}
                    >
                      {edu.degree}
                    </h3>
                    <span className="shrink-0 font-mono text-xs text-[#525866] tabular-nums">
                      {edu.year}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#3D4352]">{edu.institution}</p>
                  <p className="mt-1 font-mono text-xs font-medium text-[#C84E1D] tabular-nums">
                    {edu.score}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Certifications column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#525866]">
              <FileText className="h-4 w-4 text-[#C84E1D]" />
              <span>Certifications</span>
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col justify-between rounded-xl border border-[#10131C]/12 bg-white/70 p-5"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#C84E1D]">
                      {cert.highlight}
                    </p>
                    <h3 className="mt-2 font-display text-base font-bold leading-snug text-[#10131C]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#3D4352]">
                      {cert.issuer}
                    </p>
                    <p className="mt-1 text-xs text-[#525866]">
                      {cert.dateLabel}
                    </p>
                    <ul className="mt-3 space-y-1 text-[11px] leading-relaxed text-[#525866]">
                      {cert.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-[#10131C]/10 pt-3">
                    {cert.pdfUrl ? (
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setModalMedia({
                              title: cert.title,
                              subtitle: `${cert.issuer} · ${cert.highlight}`,
                              type: 'pdf',
                              src: cert.pdfUrl!,
                            })
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#10131C] underline decoration-[#FF7139] decoration-2 underline-offset-4 transition-colors hover:text-[#C84E1D]"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          <span>View certificate</span>
                        </button>
                        <a
                          href={cert.pdfUrl}
                          download
                          className="inline-flex items-center gap-1 text-xs text-[#525866] hover:text-[#10131C]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>PDF</span>
                        </a>
                      </div>
                    ) : (
                      <p className="text-[11px] text-[#525866]">
                        {cert.verificationNote}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Lightbox / Certificate Viewer Modal */}
      <AnimatePresence>
        {modalMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setModalMedia(null)}
            role="dialog"
            aria-modal="true"
            aria-label={modalMedia.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#10131C]/90 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#F5F5F2]/15 bg-[#191E2B] text-[#F5F5F2] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#F5F5F2]/10 px-5 py-4">
                <div className="min-w-0">
                  <h3 className="truncate font-display text-lg font-semibold">
                    {modalMedia.title}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-[#A6ABB8]">
                    {modalMedia.subtitle}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={modalMedia.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#F5F5F2]/15 px-3 text-xs font-medium text-[#F5F5F2] transition-colors hover:border-[#FF7139] hover:text-[#FF7139]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Open file</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setModalMedia(null)}
                    aria-label="Close viewer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#F5F5F2]/15 text-[#F5F5F2] transition-colors hover:border-[#FF7139] hover:text-[#FF7139]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-auto bg-[#10131C] p-3 sm:p-4">
                {modalMedia.type === 'image' ? (
                  <img
                    src={modalMedia.src}
                    alt={modalMedia.title}
                    referrerPolicy="no-referrer"
                    className="mx-auto max-h-[72vh] w-auto rounded-lg object-contain"
                  />
                ) : (
                  <iframe
                    src={modalMedia.src}
                    title={modalMedia.title}
                    className="h-[72vh] w-full rounded-lg border border-[#F5F5F2]/10 bg-white"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
