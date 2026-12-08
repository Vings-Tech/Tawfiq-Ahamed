import { motion } from 'motion/react';
import { Award, BookOpenCheck } from 'lucide-react';
import { ACHIEVEMENTS_DATA } from '@/src/data/portfolio';
import { SectionHeading } from '@/src/components/SectionHeading';

export function Achievements() {
  return (
    <section
      aria-labelledby="achievements-heading"
      className="surface-secondary border-b border-subtle pb-20 sm:pb-24 lg:pb-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          id="achievements-heading"
          heading={ACHIEVEMENTS_DATA.heading}
          subtitle={ACHIEVEMENTS_DATA.subtitle}
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {ACHIEVEMENTS_DATA.items.map((item, idx) => {
            const Icon = idx === 0 ? Award : BookOpenCheck;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="surface-card rounded-2xl p-6 transition-colors duration-200 hover:border-[#6555F5]/40 sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6555F5]/12 text-[#6555F5] dark:bg-[#6555F5]/20 dark:text-[#8275FF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <div>
                    {item.subtitle && (
                      <p className="text-xs font-semibold text-[#6555F5] dark:text-[#8275FF]">
                        {item.subtitle}
                      </p>
                    )}
                    <h3 className="mt-0.5 font-display text-lg font-bold text-main sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
