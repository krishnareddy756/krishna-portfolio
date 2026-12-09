import { useISTClock } from "../../hooks/useISTClock";
import { PROFILE } from "../../data/profile";

export function LiveClock() {
  const time = useISTClock(PROFILE.timezone, "--:--:--");

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-400">
      <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
      </span>
      {PROFILE.location} · {time}
    </span>
  );
}
