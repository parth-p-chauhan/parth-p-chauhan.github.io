import type { ExperienceItem } from "@/lib/content";

interface ExperienceProps {
  experience: ExperienceItem[];
}

export function Experience({ experience }: ExperienceProps) {
  return (
    <ol className="border-t border-border">
      {experience.map((job) => (
        <li
          className="grid grid-cols-[132px_minmax(0,1fr)] gap-x-6 gap-y-2 border-b border-border py-[22px] max-mobile:grid-cols-1 max-mobile:gap-[5px]"
          key={job.id}
        >
          <span className="pt-0.5 font-mono text-[11px] tracking-[0.03em] text-muted tabular-nums">
            {job.start} — {job.end}
          </span>
          <div>
            <h3 className="text-[16px] leading-[1.35] font-semibold tracking-[-0.012em]">
              {job.company}
            </h3>
            <p className="mt-0.5 text-[14px] text-muted max-mobile:mt-0">
              {job.role}
            </p>
            {job.description ? (
              <p className="mt-[9px] max-w-[56ch] text-[15px] leading-[1.62] text-muted max-mobile:mt-[7px]">
                {job.description}
              </p>
            ) : null}
            {job.highlights?.length ? (
              <ul className="mt-[9px] max-w-[56ch] list-[circle] pl-[1.1em] text-[15px] leading-[1.62] text-muted max-mobile:mt-[7px] [&>li+li]:mt-1.5">
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
