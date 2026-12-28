import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, Link2 } from 'lucide-react';
import {
  EXPLORATION_TOPICS,
  type ExplorationTrack,
} from '../data/portfolio';
import { Reveal } from './InteractionPrimitives';

const TRACKS: ExplorationTrack[] = [
  'All',
  'Paid & Search',
  'AI Search & Content',
  'Measurement & Automation',
];

export function ExploringSection() {
  const [activeTrack, setActiveTrack] = useState<ExplorationTrack>('All');
  const [selectedId, setSelectedId] = useState(EXPLORATION_TOPICS[0].id);

  const visibleTopics =
    activeTrack === 'All'
      ? EXPLORATION_TOPICS
      : EXPLORATION_TOPICS.filter((t) => t.track === activeTrack);

  const selectedTopic =
    visibleTopics.find((t) => t.id === selectedId) ??
    EXPLORATION_TOPICS.find((t) => t.id === selectedId) ??
    EXPLORATION_TOPICS[0];

  return (
    <section
      id="exploring"
      className="bg-[#191E2B] py-20 text-[#F5F5F2] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-[#F5F5F2]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[#FFB45C]">
              05. What I&apos;m Exploring Next
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-tight tracking-[-0.025em] text-[#F5F5F2]">
              Always Learning. Always Experimenting.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A6ABB8]">
            These areas are actively in development — kept distinct from the
            core experience already demonstrated at Dive Digital and in my
            projects.
          </p>
        </Reveal>

        {/* Explicit distinction strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#10131C]/70 px-5 py-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5 text-[#F5F5F2]">
            <Compass className="h-4 w-4 shrink-0 text-[#FFB45C]" />
            <span>
              <strong>Status transparency:</strong> Learning roadmap &amp;
              active exploration — not claimed as past mastery.
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Learning tracks">
            {TRACKS.map((track) => (
              <button
                key={track}
                type="button"
                role="tab"
                aria-selected={activeTrack === track}
                onClick={() => setActiveTrack(track)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  activeTrack === track
                    ? 'bg-[#FFB45C] text-[#10131C]'
                    : 'bg-[#191E2B] text-[#A6ABB8] hover:text-[#F5F5F2]'
                }`}
              >
                {track}
              </button>
            ))}
          </div>
        </div>

        {/* Interconnected learning dashboard */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Interactive topic constellation grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:col-span-8">
            {visibleTopics.map((topic, idx) => {
              const isSelected = topic.id === selectedTopic.id;
              const isConnected = selectedTopic.connectsTo.some(
                (name) =>
                  name.toLowerCase() === topic.name.toLowerCase() ||
                  name.toLowerCase() === topic.shortLabel.toLowerCase() ||
                  topic.name.toLowerCase().includes(name.toLowerCase()),
              );

              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedId(topic.id)}
                  className={`flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-[#FFB45C] bg-[#10131C]'
                      : isConnected
                        ? 'border-[#FF7139]/50 bg-[#10131C]/70'
                        : 'border-[#F5F5F2]/10 bg-[#10131C]/40 hover:border-[#F5F5F2]/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#A6ABB8]">
                    <span className="font-mono tabular-nums">
                      0{idx + 1}
                    </span>
                    <span
                      className={
                        isSelected
                          ? 'text-[#FFB45C]'
                          : isConnected
                            ? 'text-[#FF7139]'
                            : ''
                      }
                    >
                      {isSelected
                        ? 'Selected'
                        : isConnected
                          ? 'Connected'
                          : 'Exploring'}
                    </span>
                  </div>
                  <div className="mt-5">
                    <h3 className="font-display text-base font-semibold leading-snug text-[#F5F5F2]">
                      {topic.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#A6ABB8]">{topic.track}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active topic rationale panel */}
          <div className="lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTopic.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="flex h-full flex-col justify-between rounded-xl border border-[#F5F5F2]/12 bg-[#10131C] p-6 sm:p-7"
              >
                <div>
                  <p className="text-xs font-medium text-[#FFB45C]">
                    Actively developing · {selectedTopic.track}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-[#F5F5F2]">
                    {selectedTopic.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#F5F5F2]/90">
                    {selectedTopic.whyNext}
                  </p>

                  <div className="mt-6 border-t border-[#F5F5F2]/10 pt-5">
                    <p className="text-xs font-medium text-[#A6ABB8]">
                      Builds directly on existing foundation
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#F5F5F2]">
                      {selectedTopic.buildsOn}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#F5F5F2]/10 pt-4">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#A6ABB8]">
                    <Link2 className="h-3.5 w-3.5 text-[#FF7139]" />
                    <span>Connects with</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5F5F2]/85">
                    {selectedTopic.connectsTo.join(' · ')}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
