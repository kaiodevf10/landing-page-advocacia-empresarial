import type { ReactNode } from 'react';

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: string;
  children: ReactNode;
  tone?: 'light' | 'navy';
  align?: 'left' | 'center';
  headerClassName?: string;
  titleClassName?: string;
  className?: string;
};

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  tone = 'light',
  align = 'left',
  headerClassName = '',
  titleClassName = '',
  className = '',
}: SectionProps) {
  const isNavy = tone === 'navy';
  const isCentered = align === 'center';

  return (
    <section
      id={id}
      className={`section-space ${isNavy ? 'bg-navy-950 text-white' : 'bg-porcelain text-navy-950'} ${className}`}
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {title ? (
          <div
            className={`mb-12 ${isCentered ? 'mx-auto max-w-5xl text-center' : 'max-w-3xl'} md:mb-16 ${headerClassName}`}
          >
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h2 className={`section-title ${isCentered ? 'mx-auto' : ''} ${titleClassName}`}>
              {title}
            </h2>
            {description ? (
              <p
                className={`mt-5 text-lg leading-8 ${isCentered ? 'mx-auto max-w-3xl' : ''} ${
                  isNavy ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {description}
              </p>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
