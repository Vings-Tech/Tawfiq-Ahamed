import { LucideIcon, ArrowUpRight } from 'lucide-react';

interface ContactCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  description?: string;
  href?: string;
  external?: boolean;
  actionLabel?: string;
}

export function ContactCard({
  icon: Icon,
  label,
  value,
  description,
  href,
  external = false,
  actionLabel,
}: ContactCardProps) {
  const cardContent = (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6555F5]/12 text-[#6555F5] dark:bg-[#6555F5]/20 dark:text-[#8275FF]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        {href && (
          <ArrowUpRight
            className="h-5 w-5 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#6555F5] dark:group-hover:text-[#8275FF]"
            aria-hidden="true"
          />
        )}
      </div>

      <div>
        <p className="text-xs font-medium tracking-wide text-muted">{label}</p>
        <p className="mt-1.5 break-words font-display text-lg font-semibold text-main">
          {value}
        </p>
        {description && (
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
        )}
        {actionLabel && href && (
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[#6555F5] dark:text-[#8275FF]">
            {actionLabel}
          </span>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        aria-label={`${label}: ${value}`}
        className="group surface-card block rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6555F5]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6555F5]"
      >
        {cardContent}
      </a>
    );
  }

  return (
    <div className="surface-card rounded-2xl p-6">
      {cardContent}
    </div>
  );
}
