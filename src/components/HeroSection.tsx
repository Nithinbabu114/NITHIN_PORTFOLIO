import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, ArrowRight, CheckCircle2, Download, GitBranch, Layers, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticWrap } from './InteractionPrimitives';

type WorkspaceTab = 'campaign' | 'creative' | 'workflow';

const WORKSPACE_TABS: { id: WorkspaceTab; label: string }[] = [
  { id: 'campaign', label: 'Campaign View' },
  { id: 'creative', label: 'Ad Analysis' },
  { id: 'workflow', label: 'AI Workflow' },
];

function MarketingCommandCentre() {
  const [tab, setTab] = useState<WorkspaceTab>('campaign');
  const [selectedStage, setSelectedStage] = useState<'research' | 'creative' | 'review'>('creative');
  const [cursorTilt, setCursorTilt] = useState({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -4;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 4;
    setCursorTilt({ x: rx, y: ry });
  };

  const handleMouseLeave = () => setCursorTilt({ x: 0, y: 0 });

  const stages = [
    {
      id: 'research' as const,
      title: 'Dataset & Audit',
      detail: 'Organizing campaign inputs, competitor pages, and anomalies before drafting.',
    },
    {
      id: 'creative' as const,
      title: 'Banners & Scripts',
      detail: 'Tailoring Instagram and Facebook creatives to each client scenario.',
    },
    {
      id: 'review' as const,
      title: 'Policy & Clarity Check',
      detail: 'Verifying tone, brand rules, and IP guardrails prior to launch.',
    },
  ];

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="flex h-full flex-col justify-between rounded-xl border border-[#F5F5F2]/12 bg-[#161B27]/95 p-5 shadow-2xl shadow-black/40 transition-transform duration-300 ease-out sm:p-6"
      style={{
        transform: prefersReduced
          ? undefined
          : `perspective(1200px) rotateX(${cursorTilt.x}deg) rotateY(${cursorTilt.y}deg)`,
      }}
    >
      {/* Top strip */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F5F5F2]/10 pb-4">
          <div>
            <p className="font-display text-base font-semibold text-[#F5F5F2]">
              Marketing Workspace
            </p>
            <p className="text-xs text-[#A6ABB8]">
              Interactive conceptual preview
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Workspace preview tabs"
            className="flex items-center gap-1 rounded-lg bg-[#10131C] p-1"
          >
            {WORKSPACE_TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  tab === t.id
                    ? 'bg-[#FF7139] text-[#10131C]'
                    : 'text-[#A6ABB8] hover:text-[#F5F5F2]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic interactive content */}
        <div className="mt-5 min-h-[290px]">
          <AnimatePresence mode="wait">
            {tab === 'campaign' && (
              <motion.div
                key="campaign"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                {/* Clean illustrative trend SVG */}
                <div className="rounded-lg bg-[#10131C] p-4">
                  <div className="mb-3 flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-[#F5F5F2]">
                      Weekly Dataset Shape
                    </span>
                    <span className="font-mono text-[11px] text-[#A6ABB8]">
                      Illustrative pattern
                    </span>
                  </div>
                  <svg
                    viewBox="0 0 360 110"
                    className="h-28 w-full overflow-visible"
                    role="img"
                    aria-label="Illustrative weekly dataset pattern chart showing an anomaly flagged for review"
                  >
                    <defs>
                      <linearGradient id="areaOrange" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FF7139" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#FF7139" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {[20, 52, 84].map((y) => (
                      <line
                        key={y}
                        x1="0"
                        y1={y}
                        x2="360"
                        y2={y}
                        stroke="rgba(245,245,242,0.07)"
                        strokeWidth="1"
                      />
                    ))}
                    <path
                      d="M 8 78 C 52 72, 76 58, 118 62 C 156 65, 184 30, 224 46 C 260 60, 292 40, 352 24 L 352 104 L 8 104 Z"
                      fill="url(#areaOrange)"
                    />
                    <path
                      d="M 8 78 C 52 72, 76 58, 118 62 C 156 65, 184 30, 224 46 C 260 60, 292 40, 352 24"
                      fill="none"
                      stroke="#FF7139"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    {/* Highlighted anomaly marker */}
                    <circle cx="198" cy="36" r="5" fill="#10131C" stroke="#FFB45C" strokeWidth="2.5" />
                    <text
                      x="198"
                      y="18"
                      textAnchor="middle"
                      fill="#FFB45C"
                      fontSize="10"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      Anomaly review
                    </text>
                  </svg>
                </div>

                {/* Clickable workflow stages */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {stages.map((s) => {
                    const active = selectedStage === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedStage(s.id)}
                        className={`rounded-lg border p-3 text-left transition-colors ${
                          active
                            ? 'border-[#FF7139]/70 bg-[#FF7139]/10'
                            : 'border-[#F5F5F2]/10 bg-[#10131C]/60 hover:border-[#F5F5F2]/25'
                        }`}
                      >
                        <p className="text-xs font-semibold text-[#F5F5F2]">{s.title}</p>
                        <p className="mt-1 text-[11px] leading-relaxed text-[#A6ABB8]">
                          {s.id === 'research'
                            ? 'Dive Digital Intern'
                            : s.id === 'creative'
                              ? 'Dive Digital Associate'
                              : 'AD_GUARD_PRO_2'}
                        </p>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs leading-relaxed text-[#A6ABB8]">
                  {stages.find((s) => s.id === selectedStage)?.detail}
                </p>
              </motion.div>
            )}

            {tab === 'creative' && (
              <motion.div
                key="creative"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-4"
              >
                <div className="rounded-lg bg-[#10131C] p-4">
                  <div className="flex items-center justify-between text-xs text-[#A6ABB8]">
                    <span>Sample Draft Creative</span>
                    <span className="font-mono text-[#FFB45C]">Instagram Reel Hook</span>
                  </div>
                  <p className="mt-2.5 font-display text-lg font-semibold text-[#F5F5F2]">
                    &ldquo;Know what happens after the click, not just what earns it.&rdquo;
                  </p>
                  <p className="mt-1.5 text-xs text-[#A6ABB8]">
                    Paired with structured keyword guidance, tone clarity, and brand-policy checks inspired by the Ad Creative Analyzer project.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-[#F5F5F2]/10 bg-[#10131C]/70 p-3.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F5F2]">
                      <CheckCircle2 className="h-4 w-4 text-[#FF7139]" />
                      <span>Review Dimensions</span>
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#A6ABB8]">
                      <li>Keyword suggestions</li>
                      <li>Optimization feedback</li>
                      <li>IP &amp; organizational rules</li>
                    </ul>
                  </div>
                  <div className="rounded-lg border border-[#F5F5F2]/10 bg-[#10131C]/70 p-3.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F5F2]">
                      <Layers className="h-4 w-4 text-[#FFB45C]" />
                      <span>Creative Formats</span>
                    </div>
                    <ul className="mt-2 space-y-1.5 text-xs text-[#A6ABB8]">
                      <li>Campaign banners</li>
                      <li>Instagram video scripts</li>
                      <li>Facebook ad copy drafts</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {tab === 'workflow' && (
              <motion.div
                key="workflow"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-3"
              >
                <p className="text-xs leading-relaxed text-[#A6ABB8]">
                  How I prototype AI-assisted marketing workflows using Python, Eigent, Langflow, and Activepieces:
                </p>
                {[
                  {
                    step: '01',
                    title: 'Input Brief & Dataset',
                    note: 'Campaign goal, client scenario, and structured performance rows.',
                    icon: Layers,
                  },
                  {
                    step: '02',
                    title: 'AI Draft & Compliance Pass',
                    note: 'Keyword cues, creative feedback, and rule checks before human edit.',
                    icon: Sparkles,
                  },
                  {
                    step: '03',
                    title: 'Centralized Record & Review',
                    note: 'Structured reporting notes and MySQL-backed lead organization.',
                    icon: GitBranch,
                  },
                ].map((node, idx) => {
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.step}
                      className="relative flex items-start gap-3.5 rounded-lg border border-[#F5F5F2]/10 bg-[#10131C]/80 p-3.5"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#FF7139]/15 text-[#FF7139]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-[#F5F5F2]">{node.title}</p>
                          <span className="font-mono text-[11px] text-[#A6ABB8] tabular-nums">
                            {node.step}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#A6ABB8]">
                          {node.note}
                        </p>
                      </div>
                      {idx < 2 && (
                        <div
                          aria-hidden="true"
                          className="absolute -bottom-3 left-7 h-3 w-px bg-[#FF7139]/50"
                        />
                      )}
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom footer strip inside workspace */}
      <div className="mt-5 flex items-center justify-between border-t border-[#F5F5F2]/10 pt-3.5 text-xs text-[#A6ABB8]">
        <span>Built with CS + marketing thinking</span>
        <a
          href="#projects"
          className="inline-flex items-center gap-1 font-medium text-[#FF7139] hover:text-[#FFB45C]"
        >
          <span>See real projects</span>
          <ArrowDownRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 42]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="ambient-radial-dark hairline-grid-dark relative overflow-hidden bg-[#10131C] pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Asymmetric 2-column hero split */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Typography & CTAs */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm font-medium text-[#FFB45C]"
            >
              Tirumalasetty Nithin Babu · Digital Marketing Associate
            </motion.p>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-display text-[clamp(2.5rem,5.2vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#F5F5F2]"
            >
              Marketing Meets{' '}
              <span className="text-[#FF7139]">Technology.</span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-[#F5F5F2]/90 sm:text-xl"
            >
              I turn ideas into digital experiences, build marketing-focused
              solutions, and explore how technology can make marketing smarter.
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-xl text-base leading-relaxed text-[#A6ABB8]"
            >
              I&apos;m Nithin Babu, a digital marketing professional with a
              Computer Science background. I work across content, campaign
              analysis, creative strategy, and AI-powered marketing solutions.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticWrap>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#FF7139] px-6 py-3.5 text-sm font-semibold text-[#10131C] transition-colors hover:bg-[#FFB45C]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </MagneticWrap>
              <MagneticWrap strength={0.12}>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-[#F5F5F2]/20 bg-transparent px-6 py-3.5 text-sm font-semibold text-[#F5F5F2] transition-colors hover:border-[#F5F5F2]/60 hover:bg-[#F5F5F2]/5"
                >
                  <Download className="h-4 w-4 text-[#FFB45C]" />
                  <span>Download Resume</span>
                </a>
              </MagneticWrap>
            </motion.div>
          </div>

          {/* Right column: Interactive Marketing Command Centre */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            style={prefersReduced ? undefined : { y: visualY }}
            className="lg:col-span-5"
          >
            <MarketingCommandCentre />
          </motion.div>
        </div>

        {/* Full-width verified key facts strip below the split */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#F5F5F2]/10 pt-8 md:grid-cols-4 lg:mt-20">
          {[
            { value: '17+ months', label: 'Hands-on experience at Dive Digital' },
            { value: 'Digital Marketing', label: 'Content, analysis & creative growth' },
            { value: 'AI Workflows', label: 'Python, Eigent & automation prototypes' },
            { value: 'Based in India', label: 'Gudur, AP · Working in Chennai' },
          ].map((item) => (
            <div key={item.value} className="space-y-1">
              <p className="font-display text-lg font-semibold text-[#F5F5F2] tabular-nums sm:text-xl">
                {item.value}
              </p>
              <p className="text-xs leading-relaxed text-[#A6ABB8] sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
