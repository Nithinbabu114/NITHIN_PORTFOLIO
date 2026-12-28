import React from 'react';
import { Reveal } from './InteractionPrimitives';

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#F4F2ED] py-20 text-[#10131C] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial lead column */}
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#C84E1D]">
              01. About
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#10131C]">
              Not Just Marketing. Understanding What Makes It Work.
            </h2>

            {/* Clean custom SVG discipline-intersection visual */}
            <div className="mt-10 rounded-xl border border-[#10131C]/10 bg-[#EBE8E1] p-6">
              <p className="text-xs font-medium text-[#525866]">
                Where my work sits
              </p>
              <svg
                viewBox="0 0 360 220"
                className="mt-3 w-full"
                role="img"
                aria-label="Intersection diagram of Computer Science, Digital Marketing, and AI Automation"
              >
                <circle
                  cx="132"
                  cy="95"
                  r="72"
                  fill="#10131C"
                  fillOpacity="0.06"
                  stroke="#10131C"
                  strokeOpacity="0.3"
                  strokeWidth="1.25"
                />
                <circle
                  cx="228"
                  cy="95"
                  r="72"
                  fill="#FF7139"
                  fillOpacity="0.14"
                  stroke="#FF7139"
                  strokeOpacity="0.7"
                  strokeWidth="1.25"
                />
                <circle
                  cx="180"
                  cy="148"
                  r="64"
                  fill="#FFB45C"
                  fillOpacity="0.18"
                  stroke="#C84E1D"
                  strokeOpacity="0.45"
                  strokeWidth="1.25"
                />
                <text x="98" y="88" textAnchor="middle" fill="#10131C" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  Digital
                </text>
                <text x="98" y="103" textAnchor="middle" fill="#10131C" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  Marketing
                </text>
                <text x="262" y="88" textAnchor="middle" fill="#10131C" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  Computer
                </text>
                <text x="262" y="103" textAnchor="middle" fill="#10131C" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  Science
                </text>
                <text x="180" y="182" textAnchor="middle" fill="#10131C" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  AI Workflows
                </text>
                <circle cx="180" cy="112" r="5" fill="#FF7139" />
              </svg>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#10131C]/10 pt-3 text-xs text-[#525866]">
                <span>Dive Digital · Chennai</span>
                <span>B.E. CSE · 2026</span>
              </div>
            </div>
          </Reveal>

          {/* Storytelling right column */}
          <Reveal delay={0.08} className="flex flex-col justify-between lg:col-span-7 lg:pl-6">
            <div className="space-y-6 text-base leading-[1.75] text-[#2F3542] sm:text-lg">
              <p>
                Most people enter digital marketing strictly through creative
                channels or strictly through spreadsheets. My path started in
                Computer Science engineering at Saveetha School of Engineering,
                where I learned to break messy problems into structured data,
                logical workflows, and usable tools.
              </p>
              <p>
                Over 17 months at Dive Digital, that technical habit met real
                campaign work. From structuring recurring performance reports
                and spotting metric anomalies to scripting Instagram and
                Facebook videos and researching hospital departments for Mithra
                Heart Institute and Multi Speciality Hospital, I saw firsthand
                that creativity performs best when paired with clean analysis.
              </p>
              <p>
                Today I focus on the intersection of performance thinking,
                creative clarity, and AI-powered workflow design — evaluating
                tools like Eigent, prototyping automated drafting flows, and
                building applications like an ad creative compliance analyzer
                and a MySQL-backed CRM.
              </p>
            </div>

            {/* Philosophy statement — clean hairline framing, NO thick left bar */}
            <figure className="mt-12 border-t border-b border-[#10131C]/15 py-8">
              <blockquote className="font-display text-2xl font-semibold leading-snug tracking-tight text-[#10131C] sm:text-[1.9rem]">
                &ldquo;Good marketing gets attention. Great marketing
                understands what happens after attention.&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-xs font-medium text-[#525866]">
                Working philosophy · Creativity grounded in structured systems
              </figcaption>
            </figure>

            {/* Quiet 3-column editorial pillars */}
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {[
                {
                  title: 'Analytical & Creative',
                  text: 'Comfortable moving between campaign datasets, competitor audits, and video scripts.',
                },
                {
                  title: 'Builder Mindset',
                  text: 'Turns recurring team friction into working prototypes using Python, SQL, and JavaScript.',
                },
                {
                  title: 'Growth Curiosity',
                  text: 'Deepening practical foundations across paid media, search, and AI-assisted production.',
                },
              ].map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-display text-base font-semibold text-[#10131C]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
