import type { ReactNode } from 'react';

interface Props {
  id: string;
  eyebrow?: string;
  title?: ReactNode;
  lede?: string;
  /** A call to action shown beside the title on a wide screen, under it on a phone. */
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function Section({ id, eyebrow, title, lede, action, children, className = '' }: Props) {
  return (
    <section id={id} className={`mx-auto w-full max-w-6xl px-6 py-14 md:py-24 ${className}`}>
      {(eyebrow || title) && (
        <header className={action ? 'mb-8 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between md:gap-10' : 'mb-8 max-w-2xl md:mb-12'}>
          <div className={action ? 'max-w-2xl' : undefined}>
          {eyebrow && (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="text-[32px] font-semibold leading-[1.12] tracking-tight md:text-[44px]">
              {title}
            </h2>
          )}
          {lede && <p className="mt-4 max-w-prose text-[17px] leading-relaxed text-muted">{lede}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </header>
      )}
      {children}
    </section>
  );
}
