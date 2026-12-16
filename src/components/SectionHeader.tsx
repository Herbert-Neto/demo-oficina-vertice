interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const alignmentClasses =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex max-w-2xl flex-col ${alignmentClasses}`}>
      <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.16em] text-accent-400 uppercase">
        <span className="h-px w-5 bg-accent-500" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F5F7] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#A8B0BC] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
