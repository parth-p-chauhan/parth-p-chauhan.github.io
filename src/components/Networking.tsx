import type { NetworkingLink } from "@/lib/content";

interface NetworkingProps {
  links: NetworkingLink[];
}

export function Networking({ links }: NetworkingProps) {
  return (
    <ul className="grid grid-cols-2 gap-x-[34px] border-t border-border max-mobile:grid-cols-1">
      {links.map((link) => (
        <li className="border-b border-border" key={link.id}>
          <a
            className="group/link flex min-h-[52px] items-center justify-between gap-4 text-[15px] text-foreground transition-colors duration-150 ease-[ease] hover:text-accent"
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}{" "}
            <span
              className="inline-block font-mono text-meta text-muted transition-[translate,color] duration-150 ease-[ease] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-accent"
              aria-hidden="true"
            >
              ↗
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
