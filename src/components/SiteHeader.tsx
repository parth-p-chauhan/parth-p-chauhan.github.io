import { ThemeToggle } from "@/components/ThemeToggle";
import type { Brand } from "@/lib/content";

interface SiteHeaderProps {
  brand: Brand;
}

export function SiteHeader({ brand }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-header-border bg-header backdrop-blur-[14px]">
      <div className="page-container flex min-h-[52px] items-center justify-between">
        <a
          className="font-mono text-meta font-medium tracking-[0.14em] text-muted transition-colors duration-150 ease-[ease] hover:text-foreground"
          href="#main"
          aria-label={brand.ariaLabel}
        >
          {brand.initials}
        </a>
        <ThemeToggle />
      </div>
    </header>
  );
}
