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
    <section id={id} className={`mx-auto w-full max-w-6xl px-6 py-24 md:py-32 ${className}`}>
      {(eyebrow || title) && (
        <header className={action ? 'mb-14 flex flex-col gap-7 md:flex-row md:items-end md:justify-between md:gap-10' : 'mb-14 max-w-2xl'}>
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
