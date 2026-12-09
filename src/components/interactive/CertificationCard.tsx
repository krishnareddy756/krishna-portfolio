import { Icon } from "@iconify/react";
import { ArrowUpRight, Award, BadgeCheck } from "lucide-react";
import type { CertificationItem } from "../../types/portfolio";

interface CertificationCardProps {
  cert: CertificationItem;
  headingLevel?: "h3" | "h4";
  compact?: boolean;
}

export function CertificationCard({
  cert,
  headingLevel = "h3",
  compact = false,
}: CertificationCardProps) {
  const Heading = headingLevel;

  return (
    <article
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--line-active)] hover:bg-[var(--hover)] ${
        compact ? "p-4" : "p-5"
      }`}
    >
      {/* Subtle architectural corner stripe */}
      <div
        aria-hidden="true"
        className="bg-stripes pointer-events-none absolute right-0 top-0 h-16 w-20 opacity-20 [mask-image:radial-gradient(circle_at_top_right,black_25%,transparent_100%)]"
      />

      <div className="relative">
        {/* Top Row: Issuer Emblem + Year */}
        <div className="flex items-start justify-between gap-3">
          <span
            aria-hidden="true"
            className={`grid shrink-0 place-items-center rounded-xl border border-[var(--line)] bg-[var(--chip)] text-[var(--fg)] transition-colors duration-200 group-hover:border-[var(--line-active)] ${
              compact ? "size-9" : "size-10"
            }`}
          >
            {cert.icon ? (
              <Icon
                icon={cert.icon}
                className={compact ? "size-[18px]" : "size-5"}
              />
            ) : (
              <Award
                className={compact ? "size-4" : "size-[18px]"}
                strokeWidth={1.75}
              />
            )}
          </span>

          <div className="flex flex-wrap items-center justify-end gap-1.5">
            {cert.domain && (
              <span className="rounded-full border border-[var(--line)] bg-[var(--chip)] px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-[var(--muted)]">
                {cert.domain}
              </span>
            )}
            {cert.year && (
              <span className="rounded-full border border-[var(--line)] bg-transparent px-2 py-0.5 font-mono text-[10px] text-[var(--soft)] tabular-nums">
                {cert.year}
              </span>
            )}
          </div>
        </div>

        {/* Issuer + Title */}
        <p className="mt-4 font-mono text-[10.5px] uppercase tracking-wider text-[var(--soft)]">
          {cert.issuer}
        </p>

        <Heading
          className={`mt-1 font-semibold leading-snug tracking-tight text-[var(--fg)] ${
            compact ? "text-[14px]" : "text-[15px]"
          }`}
        >
          {cert.name}
        </Heading>
      </div>

      {/* Bottom Metadata Bar */}
      <div className="relative mt-4 flex items-center justify-between gap-3 border-t border-[var(--line)]/60 pt-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-[var(--muted)]">
          <BadgeCheck
            className="size-3.5 shrink-0 text-emerald-500"
            aria-hidden="true"
          />
          <span>Verified Credential</span>
        </span>

        {cert.url && (
          <a
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Verify ${cert.name} credential`}
            className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[var(--fg)] underline decoration-[var(--line-active)] underline-offset-4 transition-colors hover:decoration-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)]"
          >
            <span>Verify</span>
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
