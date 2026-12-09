import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { MemoryBoard } from "../components/interactive/MemoryBoard";
import { useBodyScrollLock } from "../hooks/useBodyScrollLock";

export function MemoryBoxPage() {
  useBodyScrollLock(true);

  return (
    <div className="fixed inset-0 z-[99999] h-[100dvh] w-full overflow-hidden bg-[var(--bg)]">
      <Link
        to="/experiments"
        aria-label="Back to Experiments"
        className="fixed right-4 top-4 z-[100000] inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/90 px-3 py-1.5 font-mono text-[11px] font-medium text-black/70 shadow-md backdrop-blur transition-colors hover:bg-white hover:text-black"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        <span>Experiments</span>
      </Link>

      <div
        data-lenis-prevent
        data-lenis-prevent-wheel
        className="h-full w-full overflow-hidden"
      >
        <MemoryBoard />
      </div>
    </div>
  );
}

export default MemoryBoxPage;
