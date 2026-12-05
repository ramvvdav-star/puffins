interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      {kicker && (
        <p className="text-sm font-bold tracking-wide text-sky mb-2">
          {kicker}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-navy-muted leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
