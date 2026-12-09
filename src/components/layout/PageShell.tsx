import { Link } from "react-router-dom";
import { Container } from "./Container";
import { SectionBand } from "./SectionBand";

interface PageShellProps {
  title: string;
  routePath: string;
  stageNote: string;
  fullscreen?: boolean;
}

/**
 * Lightweight Stage 1 route shell used until each route's dedicated page
 * component is implemented in Stages 3–8.
 */
export function PageShell({
  title,
  routePath,
  stageNote,
  fullscreen = false,
}: PageShellProps) {
  if (fullscreen) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg)] px-6 text-center text-[var(--fg)]">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--soft)]">
          {routePath}
        </p>
        <h1 className="mt-2 font-serif text-4xl tracking-wide">{title}</h1>
        <p className="mt-3 max-w-md text-sm text-[var(--muted)]">{stageNote}</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center rounded-lg border border-[var(--line)] bg-[var(--chip)] px-4 py-2 font-mono text-xs text-[var(--fg)] transition-colors hover:bg-[var(--hover)]"
        >
          Back to Home
        </Link>
      </section>
    );
  }

  return (
    <section>
      <SectionBand
        title={title}
        aside={
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--soft)]">
            {routePath}
          </span>
        }
      />
      <Container className="min-h-[60vh] px-6 py-10 sm:px-8">
        <p className="font-mono text-xs text-[var(--muted)]">{stageNote}</p>
      </Container>
    </section>
  );
}
