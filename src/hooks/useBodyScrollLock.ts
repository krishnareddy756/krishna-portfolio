import { useEffect } from "react";
import { useSmoothScroll } from "../context/SmoothScrollContext";

let activeLocks = 0;
let prevHtmlOverflow = "";
let prevBodyOverflow = "";
let prevBodyOverscroll = "";

export function useBodyScrollLock(locked: boolean): void {
  const { stop, start } = useSmoothScroll();

  useEffect(() => {
    if (!locked) return;

    if (activeLocks === 0) {
      prevHtmlOverflow = document.documentElement.style.overflow;
      prevBodyOverflow = document.body.style.overflow;
      prevBodyOverscroll = document.body.style.overscrollBehavior;
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      document.body.style.overscrollBehavior = "none";
      stop();
    }
    activeLocks += 1;

    return () => {
      activeLocks = Math.max(0, activeLocks - 1);
      if (activeLocks === 0) {
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
        document.body.style.overscrollBehavior = prevBodyOverscroll;
        start();
      }
    };
  }, [locked, stop, start]);
}
