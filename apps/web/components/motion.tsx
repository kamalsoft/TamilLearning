"use client";

import { motion, MotionConfig, animate, useMotionValue, useTransform } from "framer-motion";
import Link from "next/link";
import { useEffect, type ReactNode } from "react";

// Root: respects the OS reduced-motion setting (transform animations are skipped; fades remain).
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

// Entrance: children inherit "hidden" → "show" from the nearest Stagger.
export const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" as const } },
};

export function Stagger({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.06 } } }}>
      {children}
    </motion.div>
  );
}

// Tactile press: spring on hover and tap.
export function Press({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} style={{ display: "block" }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 400, damping: 22 }}>
      {children}
    </motion.div>
  );
}

// Counts up to the value whenever it changes (XP earned, streak, letters started).
export function AnimatedNumber({ value }: { value: number }) {
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v));
  useEffect(() => {
    const controls = animate(mv, value, { duration: 0.8, ease: "easeOut" });
    return () => controls.stop();
  }, [mv, value]);
  return <motion.span>{rounded}</motion.span>;
}

// Spring-animated bar. `value` is 0–1.
export function ProgressBar({ value, label }: { value: number; label: string }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <div className="xp-bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
      <motion.span
        style={{ display: "block", height: "100%", background: "var(--accent)" }}
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
      />
    </div>
  );
}

// Shimmering placeholder that keeps the geometry of the real value.
export function Skeleton({ width, height = 20 }: { width: number | string; height?: number }) {
  return <span className="skeleton" aria-hidden="true" style={{ width, height }} />;
}

export const MotionSection = motion.section;
export const MotionLink = motion.create(Link);
