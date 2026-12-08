import { MotionConfig } from 'motion/react';
import { useTheme } from '@/src/hooks/useTheme';
import { useActiveSection } from '@/src/hooks/useActiveSection';
import { Navbar } from '@/src/components/Navbar';
import { Footer } from '@/src/components/Footer';
import { Hero } from '@/src/sections/Hero';
import { About } from '@/src/sections/About';
import { Experience } from '@/src/sections/Experience';
import { Skills } from '@/src/sections/Skills';
import { Achievements } from '@/src/sections/Achievements';
import { Contact } from '@/src/sections/Contact';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen surface-main text-main">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-[#6555F5] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content">
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Achievements />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
