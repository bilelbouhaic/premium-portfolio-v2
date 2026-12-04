"use client";

import { motion, MotionConfig, type Variants } from "framer-motion";
import type { ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Respects the user's OS-level reduced-motion preference everywhere. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "header" | "article";
}

/** Scroll-triggered fade & rise, played once. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
}: RevealProps) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

/** Apple-style section header: eyebrow + large headline + optional lede. */
export function SectionHeader({
  eyebrow,
  title,
  lede,
  align = "left",
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <Reveal
      as="header"
      className={`mb-14 md:mb-20 ${align === "center" ? "mx-auto text-center" : ""} max-w-3xl`}
    >
      <p className="mb-4 text-sm font-medium tracking-wide text-accent">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="text-titanium text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl md:text-6xl"
      >
        {title}
      </h2>
      {lede && (
        <p className="mt-6 text-lg leading-relaxed font-light text-muted md:text-xl">
          {lede}
        </p>
      )}
    </Reveal>
  );
}
