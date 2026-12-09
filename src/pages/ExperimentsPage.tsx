import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Container } from "../components/layout/Container";
import { SectionBand } from "../components/layout/SectionBand";
import { Reveal } from "../components/motion/Reveal";
import { EXPERIMENTS } from "../data/experiments";

export function ExperimentsPage() {
  return (
    <div className="min-h-fit bg-[var(--bg)] text-[var(--fg)]">
      <SectionBand
        title="Experiments"
        aside={
          <span className="font-mono text-[10px] text-[var(--muted)]">
            SIDE PROJECTS / PLAYGROUND
          </span>
        }
      />

      <Container className="px-6 py-5 sm:px-8 sm:py-7">
        <Reveal>
          <p className="mb-8 text-sm text-[var(--muted)]">
            Things I make when I should be doing something else.
          </p>

          <div className="divide-y divide-[var(--line)]">
            {EXPERIMENTS.map((experiment) => (
              <Link
                key={experiment.href}
                to={experiment.href}
                className="group flex min-h-[64px] items-center gap-3 py-3 sm:gap-4"
              >
                <div className="size-[52px] shrink-0 overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--chip)] sm:size-[56px]">
                  <img
                    src={experiment.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-[14px] font-medium text-[var(--fg)] transition-all duration-300 group-hover:drop-shadow-[0_0_8px_var(--fg)] sm:text-[15px]">
                    {experiment.title}
                  </span>
                  <span className="truncate text-[12px] text-[var(--muted)] transition-all duration-300 group-hover:text-[var(--fg)] group-hover:drop-shadow-[0_0_6px_var(--fg)] sm:text-[13px]">
                    {experiment.description}
                  </span>
                </div>

                <span className="hidden shrink-0 font-mono text-[10px] text-[var(--muted)] transition-all duration-300 group-hover:text-[var(--fg)] group-hover:drop-shadow-[0_0_6px_var(--fg)] sm:block">
                  {experiment.category}
                </span>

                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-[var(--soft)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--fg)] group-hover:drop-shadow-[0_0_5px_var(--fg)]"
                />
              </Link>
            ))}
          </div>
        </Reveal>
      </Container>
    </div>
  );
}

export default ExperimentsPage;
