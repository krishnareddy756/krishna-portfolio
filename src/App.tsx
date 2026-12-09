import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import { ThemeProvider } from "./context/ThemeContext";
import { SmoothScrollProvider } from "./context/SmoothScrollContext";
import { VisitorProvider } from "./context/VisitorContext";
import { AppLayout } from "./components/layout/AppLayout";
import { ScrollRestoration } from "./components/layout/ScrollRestoration";
import { PageShell } from "./components/layout/PageShell";
import { BlueprintPreloader } from "./components/preloader/BlueprintPreloader";
import { CommandPalette } from "./components/interactive/CommandPalette";
import { CustomCursorLabel } from "./components/interactive/CustomCursorLabel";
import { KNOWN_ROUTES } from "./data/navigation";

function RoutedAppShell() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const { pathname } = useLocation();

  const isExperimentSubpage = pathname.startsWith("/experiments/");
  const isNotFound = !KNOWN_ROUTES.includes(pathname);
  const paletteAllowed = !isExperimentSubpage && !isNotFound;

  useEffect(() => {
    if (!paletteAllowed) {
      setPaletteOpen(false);
    }
  }, [paletteAllowed]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        if (paletteAllowed) {
          setPaletteOpen((prev) => !prev);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [paletteAllowed]);

  return (
    <AppLayout
      onOpenPalette={() => setPaletteOpen(true)}
      overlays={
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
        />
      }
    >
      <Routes>
        <Route
          path="/"
          element={
            <PageShell
              title="Home"
              routePath="/"
              stageNote="Stage 1 route shell — Home sections and interactions will be implemented in Stages 3–4."
            />
          }
        />
        <Route
          path="/projects"
          element={
            <PageShell
              title="Projects"
              routePath="/projects"
              stageNote="Stage 1 route shell — Searchable Projects page will be implemented in Stage 5."
            />
          }
        />
        <Route
          path="/certifications"
          element={
            <PageShell
              title="Certifications & Education"
              routePath="/certifications"
              stageNote="Stage 1 route shell — Certifications & Education page will be implemented in Stage 5."
            />
          }
        />
        <Route
          path="/experience"
          element={
            <PageShell
              title="Experience"
              routePath="/experience"
              stageNote="Stage 1 route shell — Detailed Experience page will be implemented in Stage 5."
            />
          }
        />
        <Route
          path="/contact"
          element={
            <PageShell
              title="Contact"
              routePath="/contact"
              stageNote="Stage 1 route shell — Contact page will be implemented in Stage 5."
            />
          }
        />
        <Route
          path="/writing"
          element={
            <PageShell
              title="Writing & Thoughts"
              routePath="/writing"
              stageNote="Stage 1 route shell — Writing page will be implemented in Stage 6."
            />
          }
        />
        <Route
          path="/experiments"
          element={
            <PageShell
              title="Experiments"
              routePath="/experiments"
              stageNote="Stage 1 route shell — Experiments index will be implemented in Stage 6."
            />
          }
        />
        <Route
          path="/experiments/memory-box"
          element={
            <PageShell
              title="Memory Box"
              routePath="/experiments/memory-box"
              stageNote="Stage 1 route shell — Full-screen Memory Box will be implemented in Stage 7."
              fullscreen
            />
          }
        />
        <Route
          path="/experiments/vending-machine"
          element={
            <PageShell
              title="Vending Machine"
              routePath="/experiments/vending-machine"
              stageNote="Stage 1 route shell — Isometric Vending Machine will be implemented in Stage 7."
              fullscreen
            />
          }
        />
        <Route
          path="/experiments/404"
          element={
            <PageShell
              title="404"
              routePath="/experiments/404"
              stageNote="Stage 1 route shell — Matter.js Physics 404 will be implemented in Stage 8."
              fullscreen
            />
          }
        />
        <Route
          path="*"
          element={
            <PageShell
              title="404 — Not Found"
              routePath="*"
              stageNote="Stage 1 fallback route shell — Matter.js Physics 404 will be implemented in Stage 8."
              fullscreen
            />
          }
        />
      </Routes>
    </AppLayout>
  );
}

export function App() {
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <SmoothScrollProvider>
          <VisitorProvider>
            <BrowserRouter>
              {showPreloader && (
                <BlueprintPreloader onDone={() => setShowPreloader(false)} />
              )}
              <CustomCursorLabel />
              <Analytics />
              <ScrollRestoration />
              <RoutedAppShell />
            </BrowserRouter>
          </VisitorProvider>
        </SmoothScrollProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
