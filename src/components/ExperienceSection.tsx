import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { EXPERIENCE_ROLES } from '../data/portfolio';
import { Reveal } from './InteractionPrimitives';

export function ExperienceSection() {
  const [activeRoleId, setActiveRoleId] = useState<string>(EXPERIENCE_ROLES[0].id);
  const activeRole =
    EXPERIENCE_ROLES.find((r) => r.id === activeRoleId) ?? EXPERIENCE_ROLES[0];

  return (
    <section
      id="experience"
      className="bg-[#10131C] py-20 text-[#F5F5F2] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-[#F5F5F2]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[#FF7139]">
              02. Experience
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-tight tracking-[-0.025em] text-[#F5F5F2]">
              The Journey at Dive Digital
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A6ABB8]">
            Two consecutive roles spanning July 2025 to Present — select a role
            on the timeline to inspect responsibilities and context.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive vertical timeline selector */}
          <div className="lg:col-span-5" role="tablist" aria-label="Dive Digital roles">
            <div className="relative space-y-4">
              {/* Vertical rail */}
              <div
                aria-hidden="true"
                className="absolute bottom-6 left-[15px] top-6 w-px bg-[#F5F5F2]/12"
              />

              {EXPERIENCE_ROLES.map((role, index) => {
                const isSelected = role.id === activeRoleId;
                return (
                  <button
                    key={role.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveRoleId(role.id)}
                    className={`group relative flex w-full items-start gap-5 rounded-xl border p-5 text-left transition-all duration-200 sm:p-6 ${
                      isSelected
                        ? 'border-[#FF7139]/60 bg-[#191E2B]'
                        : 'border-[#F5F5F2]/10 bg-[#10131C] hover:border-[#F5F5F2]/25 hover:bg-[#191E2B]/50'
                    }`}
                  >
                    {/* Node */}
                    <span
                      aria-hidden="true"
                      className={`relative z-10 mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs tabular-nums transition-colors ${
                        isSelected
                          ? 'border-[#FF7139] bg-[#FF7139] font-semibold text-[#10131C]'
                          : 'border-[#F5F5F2]/25 bg-[#10131C] text-[#A6ABB8] group-hover:border-[#F5F5F2]/50'
                      }`}
                    >
                      {EXPERIENCE_ROLES.length - index}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A6ABB8]">
                        <span className={isSelected ? 'text-[#FFB45C]' : ''}>
                          {role.period}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{role.durationLabel}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F5F5F2]">
                        {role.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#A6ABB8]">
                        {role.company}, {role.location}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active role details panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRole.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between rounded-xl border border-[#F5F5F2]/10 bg-[#191E2B] p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#F5F5F2]/10 pb-5 text-xs text-[#A6ABB8]">
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-[#FF7139]" />
                      {activeRole.company}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#FFB45C]" />
                      {activeRole.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#A6ABB8]" />
                      {activeRole.period}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-[#F5F5F2] sm:text-3xl">
                    {activeRole.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#A6ABB8]">
                    {activeRole.summary}
                  </p>

                  <div className="mt-7">
                    <p className="text-xs font-semibold text-[#FFB45C]">
                      Key responsibilities
                    </p>
                    <ul className="mt-4 space-y-3.5">
                      {activeRole.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#F5F5F2]/90 sm:text-base"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7139]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {activeRole.highlightContext && (
                  <div className="mt-8 rounded-lg bg-[#10131C] p-5">
                    <p className="text-xs font-semibold text-[#FF7139]">
                      {activeRole.highlightContext.label}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F5F5F2]/90">
                      {activeRole.highlightContext.detail}
                    </p>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#F5F5F2]/10 pt-5 text-xs text-[#A6ABB8]">
                  <span className="font-medium text-[#F5F5F2]">Focus:</span>
                  {activeRole.focusAreas.map((area, i) => (
                    <React.Fragment key={area}>
                      <span>{area}</span>
                      {i < activeRole.focusAreas.length - 1 && (
                        <span aria-hidden="true">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
