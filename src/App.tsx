import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ExploringSection } from './components/ExploringSection';
import { HeroSection } from './components/HeroSection';
import {
  CustomCursor,
  ScrollProgressBar,
} from './components/InteractionPrimitives';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';

const OBSERVED_SECTION_IDS = [
  'hero',
  'about',
  'experience',
  'projects',
  'capabilities',
  'exploring',
  'credentials',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const sections = OBSERVED_SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          // Map exploring to capabilities highlight or keep cleanly independent
          setActiveSection(id === 'exploring' ? 'capabilities' : id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#10131C] text-[#F5F5F2]">
        <a
          href="#hero"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#FF7139] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#10131C]"
        >
          Skip to main content
        </a>

        <CustomCursor />
        <ScrollProgressBar />
        <Navbar activeSection={activeSection} />

        <main>
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <CapabilitiesSection />
          <ExploringSection />
          <CredentialsSection />
        </main>

        <ContactSection />
      </div>
    </MotionConfig>
  );
}
