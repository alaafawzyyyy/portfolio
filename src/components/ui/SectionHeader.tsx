"use client";

import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks";
import { fadeUpVariants } from "@/lib/utils";

interface SectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ label, title, subtitle }: SectionHeaderProps) {
  const { ref, inView } = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="max-w-xl"
    >
      <motion.span
        variants={fadeUpVariants}
        custom={0}
        className="inline-block text-xs font-mono text-[var(--accent)] uppercase tracking-widest mb-3"
      >
        /{label}
      </motion.span>

      <motion.h2
        variants={fadeUpVariants}
        custom={0.1}
        className="font-display text-4xl sm:text-5xl text-[var(--text-primary)] leading-tight mb-3"
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={fadeUpVariants}
          custom={0.2}
          className="text-[var(--text-secondary)] text-base"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
