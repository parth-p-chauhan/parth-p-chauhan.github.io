import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  number: number;
  title: string;
  children: ReactNode;
  reveal?: boolean;
}

export function Section({
  id,
  number,
  title,
  children,
  reveal = true,
}: SectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      className="py-[clamp(44px,6.5vw,62px)]"
      id={id}
      aria-labelledby={titleId}
      data-reveal={reveal ? "" : undefined}
    >
      <div className="page-container">
        <div className="mb-[clamp(26px,4vw,34px)] flex items-baseline gap-3.5 border-t border-border pt-3.5">
          <span
            className="font-mono text-[11px] text-muted tabular-nums"
            aria-hidden="true"
          >
            {String(number).padStart(2, "0")}
          </span>
          <h2
            className="font-mono text-meta font-medium tracking-[0.14em] text-foreground uppercase"
            id={titleId}
          >
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}
