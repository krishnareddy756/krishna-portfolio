import { Container } from "./Container";

interface StripedSpacerProps {
  h?: string;
  className?: string;
}

export function StripedSpacer({
  h = "h-7",
  className = "",
}: StripedSpacerProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full bg-stripes ${h} ${className}`}
    >
      <Container className="h-full bg-[var(--bg)]" />
    </div>
  );
}
