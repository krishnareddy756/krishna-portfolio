import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface VisitorContextValue {
  count: number | null;
  isLoading: boolean;
}

const VisitorContext = createContext<VisitorContextValue | undefined>(undefined);

const VISITOR_KEY = "saikrishna_portfolio_views";
const SESSION_FLAG = "saikrishna_portfolio_visited";

export function VisitorProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    async function fetchCount() {
      let alreadyVisited = false;
      try {
        alreadyVisited = Boolean(window.sessionStorage.getItem(SESSION_FLAG));
        if (!alreadyVisited) {
          window.sessionStorage.setItem(SESSION_FLAG, "true");
        }
      } catch {
        // Ignore sessionStorage restrictions
      }

      const endpoint = `https://countapi.mileshilliard.com/api/v1/${
        alreadyVisited ? "get" : "hit"
      }/${VISITOR_KEY}`;

      try {
        const response = await fetch(endpoint, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Visitor counter HTTP ${response.status}`);
        }
        const data: { value?: unknown } = await response.json();
        if (!cancelled) {
          setCount(typeof data.value === "number" ? data.value : 0);
        }
      } catch {
        if (!cancelled) {
          setCount(0);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void fetchCount();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  const value = useMemo<VisitorContextValue>(
    () => ({ count, isLoading }),
    [count, isLoading]
  );

  return (
    <VisitorContext.Provider value={value}>{children}</VisitorContext.Provider>
  );
}

export function useVisitor(): VisitorContextValue {
  const ctx = useContext(VisitorContext);
  if (ctx === undefined) {
    throw new Error("useVisitor must be used within a VisitorProvider");
  }
  return ctx;
}
