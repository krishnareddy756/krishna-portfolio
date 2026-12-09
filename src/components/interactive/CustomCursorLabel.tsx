import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useFinePointer } from "../../hooks/useFinePointer";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const DEFAULT_CURSOR_LABEL = "YOU";

export function CustomCursorLabel() {
  const isFinePointer = useFinePointer();
  const reducedMotion = useReducedMotion();

  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState(DEFAULT_CURSOR_LABEL);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springX = useSpring(rawX, { stiffness: 500, damping: 35, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 500, damping: 35, mass: 0.4 });

  useEffect(() => {
    if (!isFinePointer) {
      setVisible(false);
      return undefined;
    }

    const handleMouseMove = (event: MouseEvent) => {
      rawX.set(event.clientX + 14);
      rawY.set(event.clientY + 18);

      const target = document.elementFromPoint(event.clientX, event.clientY);
      const tagged = target?.closest("[data-cursor-label]");
      const nextLabel =
        tagged?.getAttribute("data-cursor-label")?.trim() ||
        DEFAULT_CURSOR_LABEL;

      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
      setVisible(true);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("blur", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );
      window.removeEventListener("blur", handleMouseLeave);
    };
  }, [isFinePointer, rawX, rawY]);

  if (!isFinePointer) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[999999]"
      style={{
        x: reducedMotion ? rawX : springX,
        y: reducedMotion ? rawY : springY,
      }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ opacity: { duration: reducedMotion ? 0 : 0.15 } }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={label}
          initial={
            reducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 5, filter: "blur(4px)" }
          }
          animate={
            reducedMotion
              ? { opacity: 1 }
              : { opacity: 1, y: 0, filter: "blur(0px)" }
          }
          exit={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -5, filter: "blur(4px)" }
          }
          transition={{ duration: reducedMotion ? 0 : 0.16, ease: "easeOut" }}
          className="whitespace-nowrap rounded-tl-[2px] rounded-tr-[10px] rounded-br-[10px] rounded-bl-[10px] bg-[var(--fg)] px-2.5 py-1.5 font-mono text-[13px] font-semibold leading-tight tracking-tighter text-[var(--bg)] shadow-[0_4px_15px_rgba(0,0,0,0.15)]"
        >
          {label}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
