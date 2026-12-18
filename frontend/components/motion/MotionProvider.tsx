"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { EditorialCursor } from "./EditorialCursor";
import { ScrollProgress } from "./ScrollProgress";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <EditorialCursor />
      {children}
    </MotionConfig>
  );
}
