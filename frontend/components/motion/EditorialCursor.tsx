"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

export function EditorialCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const x = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const media = window.matchMedia("(pointer: fine)");
    if (!media.matches) return;

    const frame = requestAnimationFrame(() => setEnabled(true));

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, select"),
      );
      setHoveringInteractive(isInteractive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [rawX, rawY, shouldReduceMotion]);

  if (!enabled || shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: hoveringInteractive ? 1.65 : 1,
      }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2"
    >
      <div
        className={`size-7 rounded-full border transition-colors duration-200 ${
          hoveringInteractive
            ? "border-mustard-deep bg-mustard/15"
            : "border-ink/35 bg-mustard/5"
        }`}
      />
    </motion.div>
  );
}
