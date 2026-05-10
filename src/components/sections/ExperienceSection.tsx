"use client";

import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks";
import { staggerContainerVariants, staggerItemVariants, formatDate, getDuration } from "@/lib/utils";
import type { Experience } from "@/types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CheckCircle2 } from "lucide-react";

interface ExperienceSectionProps {
  experiences: Experience[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  const { ref, inView } = useScrollReveal(0.1);

  const sorted = [...experiences].sort((a, b) => a.order - b.order);

  return (
    <section id="experience" className="py-24 lg:py-32 relative">
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, var(--accent-glow) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6 relative">
        <SectionHeader
          label="Experience"
          title="Where I've worked"
          subtitle="My professional journey so far."
        />

        <motion.div
          ref={ref}
          variants={staggerContainerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-16 relative"
        >
          {/* Timeline line */}
          <div
            className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--accent)] via-[var(--border)] to-transparent hidden md:block"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {sorted.map((exp, index) => (
              <ExperienceItem key={exp.id} experience={exp} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ExperienceItem({ experience, index }: { experience: Experience; index: number }) {
  const isFirst = index === 0;

  return (
    <motion.div
      variants={staggerItemVariants}
      className="relative md:pl-20"
    >
      {/* Timeline dot */}
      <div
        className={`absolute left-[26px] top-5 w-4 h-4 rounded-full border-2 hidden md:block ${
          isFirst
            ? "bg-[var(--accent)] border-[var(--accent)]"
            : "bg-[var(--bg)] border-[var(--border)]"
        }`}
        aria-hidden="true"
      />

      <div className="p-6 rounded-2xl surface hover:border-[var(--accent)]/30 transition-colors group">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-display text-xl text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                {experience.role}
              </h3>
              {experience.current && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[var(--accent-glow)] text-[var(--accent)] border border-[var(--accent)]/30">
                  Current
                </span>
              )}
            </div>
            <p className="text-sm font-semibold text-[var(--text-secondary)]">
              {experience.company}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-xs font-mono text-[var(--text-muted)] whitespace-nowrap">
              {formatDate(experience.startDate)} —{" "}
              {experience.current ? "Present" : experience.endDate ? formatDate(experience.endDate) : "Present"}
            </p>
            <p className="text-xs font-mono text-[var(--accent)] mt-0.5">
              {getDuration(experience.startDate, experience.endDate)}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
          {experience.description}
        </p>

        {/* Achievements */}
        {experience.achievements.length > 0 && (
          <ul className="space-y-2 mb-4">
            {experience.achievements.map((achievement, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                <CheckCircle2 size={14} className="text-[var(--accent)] mt-0.5 shrink-0" />
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Technologies */}
        {experience.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-[var(--border)]">
            {experience.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded text-[10px] font-mono bg-[var(--bg)] border border-[var(--border)] text-[var(--text-muted)]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
