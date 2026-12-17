import type { Profile as ProfileContent } from "@/lib/content";

interface ProfileProps {
  profile: ProfileContent;
}

export function Profile({ profile }: ProfileProps) {
  return (
    <>
      <div className="mb-[34px] max-w-[62ch] text-[17px] leading-[1.7] max-mobile:text-[16.5px]">
        {profile.bio.map((paragraph, index) => (
          <p
            className={index > 0 ? "mt-[1.1em]" : undefined}
            key={`${index}-${paragraph}`}
          >
            {paragraph}
          </p>
        ))}
      </div>
      <dl className="border-t border-border">
        {profile.facts.map((fact) => (
          <div
            className="grid grid-cols-[132px_minmax(0,1fr)] items-baseline gap-x-6 gap-y-3 border-b border-border py-[13px] max-mobile:grid-cols-1 max-mobile:gap-1"
            key={fact.label}
          >
            <dt className="font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
              {fact.label}
            </dt>
            <dd className="flex flex-wrap items-center gap-[9px] text-[15px] text-foreground">
              {"value" in fact ? (
                <>
                  {fact.highlight ? (
                    <span
                      className="size-1.5 flex-none rounded-full bg-accent shadow-[0_0_0_3px_var(--accent-soft)]"
                      aria-hidden="true"
                    />
                  ) : null}
                  {fact.value}
                </>
              ) : (
                <a
                  className="group/link border-b border-border pb-px text-foreground transition-colors duration-150 ease-[ease] hover:border-accent hover:text-accent"
                  href={fact.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {fact.link.label}{" "}
                  <span
                    className="inline-block font-mono text-meta transition-[translate] duration-150 ease-[ease] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
