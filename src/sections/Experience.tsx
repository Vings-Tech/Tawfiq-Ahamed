import { motion } from 'motion/react';
import { EXPERIENCE_DATA } from '@/src/data/portfolio';
import { SectionHeading } from '@/src/components/SectionHeading';

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          id="experience-heading"
          heading={EXPERIENCE_DATA.heading}
          subtitle={EXPERIENCE_DATA.subtitle}
        />

        <div className="relative mt-12 space-y-8">
          {/* Vertical timeline rule on medium+ viewports */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-[19px] hidden w-px bg-[var(--border-subtle)] md:block"
          />

          {EXPERIENCE_DATA.entries.map((entry, idx) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative md:pl-14"
            >
              {/* Timeline node */}
              <div
                aria-hidden="true"
                className="gradient-brand absolute top-7 left-0 hidden h-10 w-10 items-center justify-center rounded-full font-mono-tabular text-xs font-semibold text-white shadow-md shadow-[#6555F5]/20 md:flex"
              >
                {entry.index}
              </div>

              <div className="surface-card rounded-2xl p-6 transition-colors duration-200 hover:border-[#6555F5]/40 sm:p-8">
                <div className="flex flex-col justify-between gap-4 border-b border-subtle pb-5 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#6555F5] dark:text-[#8275FF]">
                      <span className="font-mono-tabular md:hidden">
                        {entry.index}.
                      </span>
                      <span>{entry.categoryLabel}</span>
                    </div>

                    <h3 className="mt-1.5 font-display text-xl font-bold text-main sm:text-2xl">
                      {entry.title}
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-muted">
                      {entry.organization}
                      <span aria-hidden="true"> · </span>
                      {entry.location}
                    </p>
                  </div>

                  <p className="shrink-0 font-mono-tabular text-sm font-medium text-main sm:text-right">
                    {entry.duration}
                  </p>
                </div>

                {entry.description && (
                  <p className="mt-5 text-sm leading-relaxed text-main/90 sm:text-base">
                    {entry.description}
                  </p>
                )}

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
                  {entry.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6555F5] dark:bg-[#8275FF]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
