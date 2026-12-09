import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { VendingMachine } from "../components/interactive/VendingMachine";

export function VendingMachinePage() {
  return (
    <div className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center bg-[var(--bg)] px-4 py-10 text-[var(--fg)]">
      <Link
        to="/experiments"
        aria-label="Back to Experiments"
        className="fixed right-4 top-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--chip)] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--muted)] shadow-sm backdrop-blur transition-colors hover:border-[var(--soft)] hover:text-[var(--fg)]"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        <span>Experiments</span>
      </Link>

      <VendingMachine sound hint />
    </div>
  );
}

export default VendingMachinePage;
