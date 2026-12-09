import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BottomBlur } from "./BottomBlur";
import { SideMarginChrome } from "./SideMarginChrome";
import { KNOWN_ROUTES } from "../../data/navigation";

interface AppLayoutProps {
  children: ReactNode;
  onOpenPalette?: () => void;
  sideRail?: ReactNode;
  overlays?: ReactNode;
}

export function AppLayout({
  children,
  onOpenPalette,
  sideRail,
  overlays,
}: AppLayoutProps) {
  const { pathname } = useLocation();
  const isExperimentSubpage = pathname.startsWith("/experiments/");
  const isNotFound = !KNOWN_ROUTES.includes(pathname);
  const showChrome = !isNotFound && !isExperimentSubpage;

  return (
    <div
      className={
        isExperimentSubpage
          ? "relative min-h-screen bg-[var(--bg)] text-[var(--fg)]"
          : "relative min-h-screen bg-[var(--bg)] font-sans text-[var(--fg)] antialiased transition-colors duration-300"
      }
    >
      {showChrome && <SideMarginChrome />}
      {showChrome && <Navbar onOpenPalette={onOpenPalette} />}
      {showChrome && sideRail}
      <main className={isNotFound ? "relative" : "relative z-10"}>
        {children}
      </main>
      {showChrome && <Footer />}
      {showChrome && overlays}
      <BottomBlur />
    </div>
  );
}
