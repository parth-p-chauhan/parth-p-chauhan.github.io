import type { Hero as HeroContent } from "@/lib/content";

interface HeroProps {
  hero: HeroContent;
}

export function Hero({ hero }: HeroProps) {
  return (
    <section
      className="pt-[clamp(72px,12vw,112px)] pb-[clamp(56px,9vw,84px)]"
      aria-labelledby="hero-title"
    >
      <div className="page-container">
        <p className="mb-5 font-mono text-meta tracking-[0.13em] text-muted uppercase">
          {hero.kicker}
        </p>
        <h1
          id="hero-title"
          className="mb-[26px] font-display text-h1 leading-[1.02] font-semibold tracking-[-0.035em]"
        >
          {hero.name}
        </h1>
        <p className="max-w-[56ch] text-[17px] leading-[1.65] text-muted max-mobile:text-[16.5px]">
          {hero.intro}
        </p>
      </div>
    </section>
  );
}
