import { motion } from 'motion/react';
import {
  Compass,
  Laptop,
  LucideIcon,
  MessageSquareText,
  SearchCheck,
} from 'lucide-react';
import { SKILLS_DATA } from '@/src/data/portfolio';
import { SectionHeading } from '@/src/components/SectionHeading';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'research-strategy': SearchCheck,
  communication: MessageSquareText,
  'tools-technology': Laptop,
  'core-competencies': Compass,
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="surface-secondary border-t border-subtle py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          id="skills-heading"
          heading={SKILLS_DATA.heading}
          subtitle={SKILLS_DATA.subtitle}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {SKILLS_DATA.categories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Compass;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="surface-card rounded-2xl p-6 transition-colors duration-200 hover:border-[#6555F5]/40 sm:p-7"
              >
                <div className="flex items-center gap-3.5 border-b border-subtle pb-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6555F5]/12 text-[#6555F5] dark:bg-[#6555F5]/20 dark:text-[#8275FF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-main">
                    {category.title}
                  </h3>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-main sm:text-[15px]">
                  {category.items.map((skill) => (
                    <li key={skill} className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#6555F5] dark:bg-[#8275FF]"
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
