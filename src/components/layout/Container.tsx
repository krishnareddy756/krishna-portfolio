import type { ReactNode } from "react";

interface ContainerProps {
  children?: ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[760px] border-x border-dashed border-[var(--line)] ${className}`}
    >
      {children}
    </div>
  );
}
