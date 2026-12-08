import { motion } from 'motion/react';

interface SectionHeadingProps {
  id?: string;
  heading: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  id,
  heading,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`max-w-2xl ${alignment}`}
    >
      <h2
        id={id}
        className="text-balance font-display text-3xl font-bold tracking-tight text-main sm:text-4xl"
      >
        {heading}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
