import type { SiteFooter as SiteFooterContent } from "@/lib/content";

interface SiteFooterProps {
  footer: SiteFooterContent;
  year: number;
}

export function SiteFooter({ footer, year }: SiteFooterProps) {
  return (
    <footer className="border-t border-border pt-[42px] pb-10">
      <div className="page-container flex flex-wrap justify-between gap-x-6 gap-y-2.5 font-mono text-[11px] tracking-[0.03em] text-muted">
        <span>
          ©{" "}
          <span data-year suppressHydrationWarning>
            {year}
          </span>{" "}
          {footer.copyrightHolder}
        </span>
        <span>{footer.note}</span>
      </div>
    </footer>
  );
}
