import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { ABOUT_DATA } from '@/src/data/portfolio';
import { SectionHeading } from '@/src/components/SectionHeading';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="surface-secondary border-y border-subtle py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          id="about-heading"
          heading={ABOUT_DATA.heading}
          subtitle={ABOUT_DATA.subtitle}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Narrative Bio + Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-8 lg:col-span-7"
          >
            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-[17px]">
              {ABOUT_DATA.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Separate Education Card */}
            <article
              aria-label="Education details"
              className="surface-card rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6555F5]/12 text-[#6555F5] dark:bg-[#6555F5]/20 dark:text-[#8275FF]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-[#6555F5] dark:text-[#8275FF]">
                    Education
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-main">
                    {ABOUT_DATA.education.degree}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {ABOUT_DATA.education.institution}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-main">
                    <span>{ABOUT_DATA.education.location}</span>
                    <span aria-hidden="true" className="text-muted">
                      ·
                    </span>
                    <span className="font-mono-tabular">
                      {ABOUT_DATA.education.duration}
                    </span>
                    <span aria-hidden="true" className="text-muted">
                      ·
                    </span>
                    <span className="font-mono-tabular font-semibold">
                      CGPA: {ABOUT_DATA.education.cgpa}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </motion.div>

          {/* Professional Information Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="surface-card h-full rounded-2xl p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-main">
                Profile Summary
              </h3>
              <dl className="mt-5 divide-y divide-[var(--border-subtle)]">
                {ABOUT_DATA.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-3.5 first:pt-0 last:pb-0"
                  >
                    <dt className="text-sm text-muted">{fact.label}</dt>
                    <dd
                      className={`text-right text-sm font-semibold text-main ${
                        fact.isNumeric ? 'font-mono-tabular' : ''
                      }`}
                    >
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
