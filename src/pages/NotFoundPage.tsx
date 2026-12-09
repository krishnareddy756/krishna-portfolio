import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import { Physics404 } from "../components/interactive/Physics404";

export function NotFoundPage() {
  const { pathname } = useLocation();
  const isExperimentRoute = pathname === "/experiments/404";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--bg)] text-[var(--fg)]">
      <nav
        aria-label="404 navigation"
        className="fixed right-4 top-4 z-50 flex items-center gap-2"
      >
        {isExperimentRoute && (
          <Link
            to="/experiments"
            aria-label="Back to Experiments"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--chip)] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--muted)] shadow-sm backdrop-blur transition-colors hover:border-[var(--soft)] hover:text-[var(--fg)]"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Experiments</span>
          </Link>
        )}

        <Link
          to="/"
          aria-label="Go to Home"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--chip)] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--muted)] shadow-sm backdrop-blur transition-colors hover:border-[var(--soft)] hover:text-[var(--fg)]"
        >
          <Home className="size-3.5" aria-hidden="true" />
          <span>Home</span>
        </Link>
      </nav>

      <Physics404 />
    </div>
  );
}

export default NotFoundPage;
