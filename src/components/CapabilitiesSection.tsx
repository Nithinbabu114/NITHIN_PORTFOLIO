import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CAPABILITY_CATEGORIES } from '../data/portfolio';
import { Reveal } from './InteractionPrimitives';

export function CapabilitiesSection() {
  const [activeCategoryId, setActiveCategoryId] = useState(CAPABILITY_CATEGORIES[0].id);
  const activeCategory =
    CAPABILITY_CATEGORIES.find((c) => c.id === activeCategoryId) ??
    CAPABILITY_CATEGORIES[0];

  const [selectedItemName, setSelectedItemName] = useState(
    activeCategory.items[0].name,
  );

  const handleCategoryChange = (id: string) => {
    setActiveCategoryId(id);
    const cat = CAPABILITY_CATEGORIES.find((c) => c.id === id);
    if (cat && cat.items.length > 0) {
      setSelectedItemName(cat.items[0].name);
    }
  };

  const selectedItem =
    activeCategory.items.find((i) => i.name === selectedItemName) ??
    activeCategory.items[0];

  return (
    <section
      id="capabilities"
      className="bg-[#10131C] py-20 text-[#F5F5F2] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col justify-between gap-4 border-b border-[#F5F5F2]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[#FF7139]">
              04. Marketing Capabilities
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.5vw,3rem)] font-bold leading-tight tracking-[-0.025em] text-[#F5F5F2]">
              An Interactive Map of Applied Skills
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A6ABB8]">
            No arbitrary percentages or progress bars. Select any category and
            capability to see how it connects to real work, projects, or tools.
          </p>
        </Reveal>

        {/* Category segmented selector */}
        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Capability categories"
        >
          {CAPABILITY_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategoryId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category.id)}
                className={`whitespace-nowrap rounded-md px-4 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#FF7139] text-[#10131C]'
                    : 'border border-[#F5F5F2]/12 bg-[#191E2B]/60 text-[#A6ABB8] hover:border-[#F5F5F2]/30 hover:text-[#F5F5F2]'
                }`}
              >
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Interactive map split */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Selectable nodes */}
          <div className="lg:col-span-7">
            <p className="text-sm text-[#A6ABB8]">{activeCategory.description}</p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {activeCategory.items.map((item) => {
                const isSelected = item.name === selectedItem.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setSelectedItemName(item.name)}
                    className={`group flex items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all duration-150 ${
                      isSelected
                        ? 'border-[#FF7139] bg-[#191E2B]'
                        : 'border-[#F5F5F2]/10 bg-[#191E2B]/40 hover:border-[#F5F5F2]/25 hover:bg-[#191E2B]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate font-display text-base font-semibold text-[#F5F5F2]">
                        {item.name}
                      </p>
                      <p className="mt-1 truncate text-xs text-[#A6ABB8]">
                        {item.contextLabel}
                      </p>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                        isSelected
                          ? 'translate-x-0.5 text-[#FF7139]'
                          : 'text-[#A6ABB8]/50 group-hover:translate-x-0.5 group-hover:text-[#F5F5F2]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail connection panel */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategory.id}-${selectedItem.name}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between rounded-xl border border-[#F5F5F2]/12 bg-[#191E2B] p-6 sm:p-8"
              >
                <div>
                  <p className="text-xs font-medium text-[#FFB45C]">
                    {activeCategory.title} · {selectedItem.contextLabel}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F5F2]">
                    {selectedItem.name}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#F5F5F2]/90">
                    {selectedItem.connection}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#F5F5F2]/10 pt-4 text-xs text-[#A6ABB8]">
                  Grounded in Dive Digital experience, academic builds, or
                  workflow tooling. Also supported by communication, teamwork,
                  adaptability, time management, and cross-functional
                  collaboration.
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
