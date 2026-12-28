import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Database,
  ExternalLink,
  Github,
  Play,
  ShieldCheck,
} from 'lucide-react';
import {
  PROJECTS,
  SAMPLE_AD_CREATIVES,
  SAMPLE_CRM_LEADS,
  type LeadStage,
  type ProjectCaseStudy,
  type SampleCrmLead,
} from '../data/portfolio';
import { Reveal } from './InteractionPrimitives';

const LEAD_STAGES: ('All' | LeadStage)[] = [
  'All',
  'New Lead',
  'Contacted',
  'Qualified',
  'Follow-Up',
];

function AdAnalyzerPreview() {
  const [selectedId, setSelectedId] = useState(SAMPLE_AD_CREATIVES[0].id);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzedId, setAnalyzedId] = useState(SAMPLE_AD_CREATIVES[0].id);

  const sample =
    SAMPLE_AD_CREATIVES.find((c) => c.id === selectedId) ?? SAMPLE_AD_CREATIVES[0];
  const displayResult =
    SAMPLE_AD_CREATIVES.find((c) => c.id === analyzedId) ?? sample;

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setAnalyzing(true);
    window.setTimeout(() => {
      setAnalyzedId(id);
      setAnalyzing(false);
    }, 260);
  };

  const handleRerun = () => {
    setAnalyzing(true);
    window.setTimeout(() => {
      setAnalyzedId(selectedId);
      setAnalyzing(false);
    }, 340);
  };

  const scorePercent = displayResult.score;
  const isFlagged = scorePercent < 60;

  return (
    <div className="rounded-xl border border-[#F5F5F2]/12 bg-[#10131C] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F5F5F2]/10 pb-4">
        <div>
          <p className="font-display text-sm font-semibold text-[#F5F5F2]">
            Simulated Analyzer Interface
          </p>
          <p className="text-xs text-[#A6ABB8]">
            Illustrative sample data — not live production metrics
          </p>
        </div>

        <button
          type="button"
          onClick={handleRerun}
          disabled={analyzing}
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#FF7139]/50 bg-[#FF7139]/10 px-3 py-1.5 text-xs font-semibold text-[#FFB45C] transition-colors hover:bg-[#FF7139] hover:text-[#10131C] disabled:opacity-60"
        >
          <Play className="h-3.5 w-3.5" />
          <span>{analyzing ? 'Checking...' : 'Run Analysis'}</span>
        </button>
      </div>

      {/* Creative picker */}
      <div
        className="mt-4 flex flex-wrap gap-1.5"
        role="tablist"
        aria-label="Sample ad creatives"
      >
        {SAMPLE_AD_CREATIVES.map((c) => {
          const active = c.id === selectedId;
          return (
            <button
              key={c.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => handleSelect(c.id)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? 'bg-[#F5F5F2] text-[#10131C]'
                  : 'bg-[#191E2B] text-[#A6ABB8] hover:text-[#F5F5F2]'
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Left: Ad creative preview card */}
        <div className="rounded-lg border border-[#F5F5F2]/10 bg-[#191E2B] p-4 xl:col-span-5">
          <div className="flex items-center justify-between text-[11px] text-[#A6ABB8]">
            <span>Creative Preview</span>
            <span>{sample.channel}</span>
          </div>

          <div className="mt-3 rounded-lg bg-[#F4F2ED] p-4 text-[#10131C]">
            <p className="text-[11px] font-medium text-[#525866]">
              Sponsored Draft
            </p>
            <h4 className="mt-2 font-display text-base font-bold leading-snug text-[#10131C]">
              {sample.headline}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-[#3D4352]">
              {sample.body}
            </p>
            <div className="mt-4 inline-flex items-center rounded bg-[#10131C] px-3 py-1.5 text-[11px] font-semibold text-[#F5F5F2]">
              {sample.cta}
            </div>
          </div>

          {/* Keywords */}
          <div className="mt-4">
            <p className="text-[11px] font-medium text-[#A6ABB8]">
              Suggested Keywords (sample)
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#F5F5F2]/85">
              {displayResult.keywords.join(' · ')}
            </p>
          </div>
        </div>

        {/* Right: Analysis & compliance panel */}
        <div
          className={`flex flex-col justify-between rounded-lg border border-[#F5F5F2]/10 bg-[#191E2B] p-4 transition-opacity duration-200 xl:col-span-7 ${
            analyzing ? 'opacity-50' : 'opacity-100'
          }`}
        >
          {/* Score header */}
          <div className="flex items-center justify-between gap-4 border-b border-[#F5F5F2]/10 pb-3.5">
            <div>
              <p className="text-[11px] text-[#A6ABB8]">
                Illustrative Ad Score
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-3xl font-bold tabular-nums text-[#F5F5F2]">
                  {scorePercent}
                </span>
                <span className="font-mono text-xs text-[#A6ABB8]">/ 100</span>
              </div>
            </div>
            <div
              className={`flex items-center gap-1.5 text-xs font-semibold ${
                isFlagged ? 'text-[#FFB45C]' : 'text-[#F5F5F2]'
              }`}
            >
              {isFlagged ? (
                <>
                  <AlertTriangle className="h-4 w-4 text-[#FFB45C]" />
                  <span>Needs revision</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4 text-[#FF7139]" />
                  <span>Policy clear</span>
                </>
              )}
            </div>
          </div>

          {/* Score bar */}
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#10131C]">
            <motion.div
              key={`${displayResult.id}-bar`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: scorePercent / 100 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={`h-full w-full origin-left ${
                isFlagged ? 'bg-[#FFB45C]' : 'bg-[#FF7139]'
              }`}
            />
          </div>

          {/* Compliance checks */}
          <div className="mt-4 space-y-2">
            <p className="text-[11px] font-medium text-[#A6ABB8]">
              Compliance &amp; IP Validation
            </p>
            {displayResult.complianceChecks.map((check) => (
              <div
                key={check.rule}
                className="flex items-start justify-between gap-3 rounded-md bg-[#10131C]/80 px-3 py-2 text-xs"
              >
                <div>
                  <p className="font-medium text-[#F5F5F2]">{check.rule}</p>
                  <p className="mt-0.5 text-[11px] text-[#A6ABB8]">{check.note}</p>
                </div>
                <span
                  className={`shrink-0 font-mono text-[11px] ${
                    check.status === 'pass' ? 'text-[#F5F5F2]' : 'text-[#FFB45C]'
                  }`}
                >
                  {check.status === 'pass' ? 'Pass' : 'Flagged'}
                </span>
              </div>
            ))}
          </div>

          {/* Optimization feedback */}
          <div className="mt-4 border-t border-[#F5F5F2]/10 pt-3">
            <p className="text-[11px] font-medium text-[#A6ABB8]">
              Optimization Notes
            </p>
            <ul className="mt-2 space-y-1.5">
              {displayResult.feedback.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[#F5F5F2]/85"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF7139]" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function CrmPrototypePreview() {
  const [leads, setLeads] = useState<SampleCrmLead[]>(SAMPLE_CRM_LEADS);
  const [stageFilter, setStageFilter] = useState<'All' | LeadStage>('All');
  const [selectedLeadId, setSelectedLeadId] = useState<string>(SAMPLE_CRM_LEADS[0].id);

  const filteredLeads =
    stageFilter === 'All'
      ? leads
      : leads.filter((l) => l.stage === stageFilter);

  const selectedLead =
    filteredLeads.find((l) => l.id === selectedLeadId) ??
    filteredLeads[0] ??
    leads[0];

  const handleUpdateStage = (leadId: string, nextStage: LeadStage) => {
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === leadId
          ? {
              ...lead,
              stage: nextStage,
              interactions: [
                {
                  date: 'Just now',
                  type: 'Stage update',
                  summary: `Moved record stage to ${nextStage} (simulated in preview).`,
                },
                ...lead.interactions,
              ],
            }
          : lead,
      ),
    );
  };

  return (
    <div className="rounded-xl border border-[#F5F5F2]/12 bg-[#10131C] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F5F5F2]/10 pb-4">
        <div>
          <p className="font-display text-sm font-semibold text-[#F5F5F2]">
            Interactive CRM Prototype Preview
          </p>
          <p className="text-xs text-[#A6ABB8]">
            Illustrative sample records — demonstrates centralized MySQL workflow
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A6ABB8]">
          <Database className="h-3.5 w-3.5 text-[#FF7139]" />
          <span className="tabular-nums">{leads.length} sample records</span>
        </div>
      </div>

      {/* Stage filter bar */}
      <div
        className="mt-4 flex flex-wrap gap-1.5"
        role="tablist"
        aria-label="Filter leads by stage"
      >
        {LEAD_STAGES.map((stage) => {
          const active = stageFilter === stage;
          const count =
            stage === 'All'
              ? leads.length
              : leads.filter((l) => l.stage === stage).length;
          return (
            <button
              key={stage}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setStageFilter(stage)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? 'bg-[#FF7139] text-[#10131C]'
                  : 'bg-[#191E2B] text-[#A6ABB8] hover:text-[#F5F5F2]'
              }`}
            >
              {stage} <span className="tabular-nums opacity-75">({count})</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Leads list */}
        <div className="overflow-hidden rounded-lg border border-[#F5F5F2]/10 bg-[#191E2B] xl:col-span-7">
          <div className="grid grid-cols-12 border-b border-[#F5F5F2]/10 px-4 py-2.5 text-[11px] font-medium text-[#A6ABB8]">
            <span className="col-span-5">Contact / Org</span>
            <span className="col-span-3">Channel</span>
            <span className="col-span-4 text-right">Stage</span>
          </div>

          <div className="divide-y divide-[#F5F5F2]/8">
            {filteredLeads.length === 0 ? (
              <p className="px-4 py-8 text-center text-xs text-[#A6ABB8]">
                No sample records in this stage.
              </p>
            ) : (
              filteredLeads.map((lead) => {
                const isSelected = lead.id === selectedLead?.id;
                return (
                  <button
                    key={lead.id}
                    type="button"
                    onClick={() => setSelectedLeadId(lead.id)}
                    className={`grid w-full grid-cols-12 items-center px-4 py-3 text-left transition-colors ${
                      isSelected
                        ? 'bg-[#FF7139]/12'
                        : 'hover:bg-[#F5F5F2]/[0.04]'
                    }`}
                  >
                    <div className="col-span-5 min-w-0 pr-2">
                      <p className="truncate text-xs font-semibold text-[#F5F5F2]">
                        {lead.name}
                      </p>
                      <p className="truncate text-[11px] text-[#A6ABB8]">
                        {lead.organization}
                      </p>
                    </div>
                    <span className="col-span-3 truncate text-[11px] text-[#A6ABB8]">
                      {lead.channel}
                    </span>
                    <span
                      className={`col-span-4 text-right font-mono text-[11px] ${
                        lead.stage === 'Qualified'
                          ? 'text-[#FF7139]'
                          : lead.stage === 'Follow-Up'
                            ? 'text-[#FFB45C]'
                            : 'text-[#F5F5F2]/85'
                      }`}
                    >
                      {lead.stage}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Selected lead record & activity */}
        {selectedLead && (
          <div className="flex flex-col justify-between rounded-lg border border-[#F5F5F2]/10 bg-[#191E2B] p-4 xl:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-2 border-b border-[#F5F5F2]/10 pb-3">
                <div>
                  <p className="font-mono text-[11px] text-[#A6ABB8] tabular-nums">
                    Record {selectedLead.id}
                  </p>
                  <h4 className="mt-0.5 font-display text-base font-semibold text-[#F5F5F2]">
                    {selectedLead.name}
                  </h4>
                  <p className="text-xs text-[#A6ABB8]">
                    {selectedLead.organization}
                  </p>
                </div>
                <span className="text-[11px] text-[#FFB45C]">
                  {selectedLead.lastActivity}
                </span>
              </div>

              <div className="mt-3">
                <label
                  htmlFor="crm-stage-select"
                  className="block text-[11px] font-medium text-[#A6ABB8]"
                >
                  Move stage (try interactive update)
                </label>
                <select
                  id="crm-stage-select"
                  value={selectedLead.stage}
                  onChange={(e) =>
                    handleUpdateStage(selectedLead.id, e.target.value as LeadStage)
                  }
                  className="mt-1.5 w-full rounded-md border border-[#F5F5F2]/15 bg-[#10131C] px-3 py-2 text-xs text-[#F5F5F2] focus:border-[#FF7139] focus:outline-none"
                >
                  <option value="New Lead">New Lead</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Qualified">Qualified</option>
                  <option value="Follow-Up">Follow-Up</option>
                </select>
              </div>

              <p className="mt-3.5 text-xs leading-relaxed text-[#F5F5F2]/85">
                {selectedLead.ownerNote}
              </p>

              <div className="mt-4 border-t border-[#F5F5F2]/10 pt-3">
                <p className="text-[11px] font-medium text-[#A6ABB8]">
                  Communication Log
                </p>
                <div className="mt-2 space-y-2 max-h-[140px] overflow-y-auto pr-1">
                  {selectedLead.interactions.map((entry, idx) => (
                    <div
                      key={`${entry.date}-${idx}`}
                      className="rounded-md bg-[#10131C]/80 px-3 py-2 text-xs"
                    >
                      <div className="flex items-center justify-between text-[11px] text-[#A6ABB8]">
                        <span className="font-medium text-[#F5F5F2]">
                          {entry.type}
                        </span>
                        <span className="tabular-nums">{entry.date}</span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#A6ABB8]">
                        {entry.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: ProjectCaseStudy }) {
  const [detailTab, setDetailTab] = useState<'overview' | 'problem' | 'approach'>('overview');

  return (
    <Reveal className="rounded-2xl border border-[#F5F5F2]/10 bg-[#191E2B] p-6 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Case study narrative */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A6ABB8]">
              <span className="font-mono font-medium text-[#FF7139] tabular-nums">
                Project {project.index}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.stack.join(' / ')}</span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-[#F5F5F2] sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A6ABB8] sm:text-base">
              {project.subtitle}
            </p>

            {/* Case study narrative switcher */}
            <div
              className="mt-6 flex items-center gap-1 rounded-lg bg-[#10131C] p-1"
              role="tablist"
              aria-label={`${project.title} details`}
            >
              {(
                [
                  { id: 'overview', label: 'Overview' },
                  { id: 'problem', label: 'Problem' },
                  { id: 'approach', label: 'Approach' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={detailTab === t.id}
                  onClick={() => setDetailTab(t.id)}
                  className={`flex-1 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    detailTab === t.id
                      ? 'bg-[#191E2B] text-[#F5F5F2]'
                      : 'text-[#A6ABB8] hover:text-[#F5F5F2]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="mt-4 min-h-[84px]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={detailTab}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="text-sm leading-relaxed text-[#F5F5F2]/90"
                >
                  {project[detailTab]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Key functionality */}
            <div className="mt-6 border-t border-[#F5F5F2]/10 pt-5">
              <p className="text-xs font-semibold text-[#FFB45C]">
                Key functionality
              </p>
              <ul className="mt-3 space-y-2">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-[#A6ABB8]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7139]"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Ownership + Links */}
          <div className="mt-8 space-y-4 border-t border-[#F5F5F2]/10 pt-5">
            <p className="text-xs text-[#A6ABB8]">{project.ownershipNote}</p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#FF7139] px-4 py-2.5 text-xs font-semibold text-[#10131C] transition-colors hover:bg-[#FFB45C]"
              >
                <Github className="h-4 w-4" />
                <span>View on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#A6ABB8]">
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                <span>{project.liveStatus}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Interactive visual showcase */}
        <div className="flex flex-col justify-center lg:col-span-7">
          {project.id === 'ad-analyzer' ? (
            <AdAnalyzerPreview />
          ) : (
            <CrmPrototypePreview />
          )}
        </div>
      </div>
    </Reveal>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="bg-[#141824] py-20 text-[#F5F5F2] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-[#F5F5F2]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[#FF7139]">
              03. Projects
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-tight tracking-[-0.025em] text-[#F5F5F2]">
              Where Ideas Become Solutions
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A6ABB8]">
            Explore both applications interactively below. Simulated interface
            data is strictly illustrative; real source repositories are linked
            directly from GitHub.
          </p>
        </Reveal>

        <div className="mt-12 space-y-10">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
