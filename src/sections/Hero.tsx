import { motion } from 'motion/react';
import { ArrowDownRight, Download } from 'lucide-react';
import { HERO_DATA } from '@/src/data/portfolio';

export function Hero() {
  const handleExploreClick = () => {
    const experienceSection = document.getElementById('experience');
    if (experienceSection) {
      experienceSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Subtle architectural background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] overflow-hidden"
      >
        <div className="absolute -top-28 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#6555F5]/14 blur-[120px] dark:bg-[#6555F5]/20" />
        <div className="absolute top-20 right-0 h-[300px] w-[360px] rounded-full bg-[#8275FF]/10 blur-[100px] dark:bg-[#8275FF]/14" />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typography & Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="font-display text-sm font-semibold tracking-wider text-[#6555F5] dark:text-[#8275FF]">
              {HERO_DATA.greeting}
            </p>

            <h1
              id="hero-heading"
              className="mt-3 text-balance font-display text-4xl font-bold tracking-tight text-main sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              {HERO_DATA.name}
            </h1>

            <p className="mt-3 font-display text-xl font-semibold tracking-tight gradient-text sm:text-2xl">
              {HERO_DATA.title}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {HERO_DATA.description}
            </p>

            {/* Unboxed editorial metadata line */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-main/85 dark:text-[#F5F5FF]/85">
              {HERO_DATA.highlights.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-3">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[#6555F5] dark:text-[#8275FF]">
                      ·
                    </span>
                  )}
                  <span>{item}</span>
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 md:justify-start">
              <button
                type="button"
                onClick={handleExploreClick}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#6555F5] px-6 py-3 font-display text-sm font-semibold text-white shadow-lg shadow-[#6555F5]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#5646E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6555F5] cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={HERO_DATA.resumePath}
                download={HERO_DATA.resumeFilename}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-subtle bg-white/80 px-6 py-3 font-display text-sm font-semibold text-main transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6555F5]/50 hover:text-[#6555F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6555F5] dark:bg-[#1C203A] dark:hover:border-[#8275FF]/50 dark:hover:text-[#8275FF]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Typography-led Initials & Analytical Profile Frame */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="surface-card relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#6555F5]/12 blur-2xl dark:bg-[#6555F5]/18"
              />

              <div className="relative flex items-center justify-between gap-4">
                <div className="gradient-brand flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl font-display text-2xl font-bold tracking-tight text-white shadow-md shadow-[#6555F5]/25">
                  {HERO_DATA.initials}
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-muted">Location</p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-main">
                    Dubai, UAE
                  </p>
                </div>
              </div>

              <div className="relative my-8 border-t border-subtle pt-6">
                <p className="text-xs font-medium text-muted">Core Focus Areas</p>
                <ul className="mt-4 space-y-3.5 text-sm text-main">
                  <li className="flex items-baseline justify-between gap-4 border-b border-subtle pb-3">
                    <span className="font-medium">Market &amp; Sector Research</span>
                    <span className="font-mono-tabular text-xs text-muted">01</span>
                  </li>
                  <li className="flex items-baseline justify-between gap-4 border-b border-subtle pb-3">
                    <span className="font-medium">Policy &amp; Data Synthesis</span>
                    <span className="font-mono-tabular text-xs text-muted">02</span>
                  </li>
                  <li className="flex items-baseline justify-between gap-4">
                    <span className="font-medium">Structured Reporting</span>
                    <span className="font-mono-tabular text-xs text-muted">03</span>
                  </li>
                </ul>
              </div>

              <div className="relative flex items-center justify-between gap-4 border-t border-subtle pt-5 text-xs text-muted">
                <span>B.A. Public Policy (2024)</span>
                <span className="font-mono-tabular font-medium text-main">
                  Visa valid until 2028
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
