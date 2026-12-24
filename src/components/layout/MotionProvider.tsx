"use client";

import { MotionConfig } from "framer-motion";

/** Hormati pengaturan "kurangi gerakan": animasi transform/layout dimatikan, fade tetap berjalan. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
