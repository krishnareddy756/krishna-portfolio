import type { ReactNode } from "react";
import { Container } from "./Container";

interface SectionBandProps {
  title: string;
  aside?: ReactNode;
  id?: string;
}

export function SectionBand({ title, aside, id }: SectionBandProps) {
  return (
    <div
      id={id}
      className="relative w-full border-y border-[var(--line)] bg-[var(--bg)] bg-stripes"
    >
      <Container className="bg-[var(--bg)]">
        <span
          aria-hidden="true"
          className="absolute top-0 left-0 z-20 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 bg-[var(--fg)] opacity-40"
        />
        <span
          aria-hidden="true"
          className="absolute top-0 right-0 z-20 h-[3px] w-[3px] translate-x-1/2 -translate-y-1/2 bg-[var(--fg)] opacity-40"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 z-20 h-[3px] w-[3px] -translate-x-1/2 translate-y-1/2 bg-[var(--fg)] opacity-40"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-0 right-0 z-20 h-[3px] w-[3px] translate-x-1/2 translate-y-1/2 bg-[var(--fg)] opacity-40"
        />
        <div className="flex w-full items-center justify-between gap-4 px-6 py-3 sm:px-8">
          <h2 className="font-serif text-2xl tracking-wide text-[var(--fg)]">
            {title}
          </h2>
          {aside}
        </div>
      </Container>
    </div>
  );
}
