import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useSmoothScroll } from "../../context/SmoothScrollContext";

export function ScrollRestoration() {
  const { pathname, hash } = useLocation();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          scrollTo(element, { immediate: true });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    scrollTo(0, { immediate: true });
    return undefined;
  }, [pathname, hash, scrollTo]);

  return null;
}
