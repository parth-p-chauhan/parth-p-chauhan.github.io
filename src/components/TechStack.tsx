import type { StackGroup } from "@/lib/content";

interface TechStackProps {
  stack: StackGroup[];
}

export function TechStack({ stack }: TechStackProps) {
  return (
    <dl className="border-t border-border">
      {stack.map((group) => (
        <div
          className="grid grid-cols-[152px_minmax(0,1fr)] items-baseline gap-x-6 gap-y-2 border-b border-border py-[13px] max-mobile:grid-cols-1 max-mobile:gap-1 max-mobile:py-[15px]"
          key={group.id}
        >
          <dt className="font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
            {group.label}
          </dt>
          <dd className="text-[15px] leading-[1.7] text-foreground">
            {group.items.join(", ")}
          </dd>
        </div>
      ))}
    </dl>
  );
}
