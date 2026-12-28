import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
  { id: 'credentials', label: 'Credentials', href: '#credentials' },
] as const;

export function Navbar({ activeSection }: { activeSection: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'border-b border-[#F5F5F2]/10 bg-[#10131C]/90 py-3.5 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
          {/* Zone 1: Single text wordmark */}
          <a
            href="#hero"
            className="whitespace-nowrap shrink-0 font-display text-lg font-bold tracking-tight text-[#F5F5F2] transition-colors hover:text-[#FF7139]"
          >
            Nithin Babu
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#F5F5F2]'
                      : 'text-[#A6ABB8] hover:text-[#F5F5F2]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF7139]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action on desktop, menu toggle on mobile */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#contact"
              className="hidden whitespace-nowrap shrink-0 rounded-md bg-[#FF7139] px-4 py-2 text-sm font-semibold text-[#10131C] transition-colors hover:bg-[#FFB45C] md:inline-flex"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#F5F5F2]/15 text-[#F5F5F2] transition-colors hover:border-[#FF7139] hover:text-[#FF7139] md:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#10131C]/95 backdrop-blur-md md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex h-full flex-col justify-between px-6 py-6">
              <div className="flex items-center justify-between">
                <a
                  href="#hero"
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-lg font-bold tracking-tight text-[#F5F5F2]"
                >
                  Nithin Babu
                </a>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#F5F5F2]/15 text-[#F5F5F2]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`border-b border-[#F5F5F2]/10 py-4 font-display text-3xl font-semibold tracking-tight transition-colors ${
                      activeSection === link.id
                        ? 'text-[#FF7139]'
                        : 'text-[#F5F5F2] hover:text-[#FF7139]'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="py-4 font-display text-3xl font-semibold tracking-tight text-[#F5F5F2] hover:text-[#FF7139]"
                >
                  Contact
                </a>
              </nav>

              <div className="space-y-4 border-t border-[#F5F5F2]/10 pt-6">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-[#FF7139] px-5 py-3.5 text-sm font-semibold text-[#10131C]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
                <div className="flex items-center justify-between text-xs text-[#A6ABB8]">
                  <a href={`mailto:${PROFILE.email}`} className="hover:text-[#F5F5F2]">
                    {PROFILE.email}
                  </a>
                  <a href={PROFILE.phoneHref} className="hover:text-[#F5F5F2] tabular-nums">
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
