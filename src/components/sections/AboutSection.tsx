"use client";

import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks";
import { staggerContainerVariants, staggerItemVariants, fadeUpVariants } from "@/lib/utils";
import type { PersonalInfo, SkillCategory } from "@/types";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface AboutSectionProps {
  personalInfo: PersonalInfo;
  skillCategories: SkillCategory[];
}

export function AboutSection({ personalInfo, skillCategories }: AboutSectionProps) {
  const { ref: bioRef, inView: bioInView } = useScrollReveal();
  const { ref: skillsRef, inView: skillsInView } = useScrollReveal();

  const sortedCategories = [...skillCategories].sort((a, b) => a.order - b.order);

  return (
    <section id="about" className="py-24 lg:py-32 relative">
      {/* Subtle background accent */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6 relative">
        <SectionHeader
          label="About"
          title="Who I am"
          subtitle="A bit about my background and what I do."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16">
          {/* Bio */}
          <motion.div
            ref={bioRef}
            variants={fadeUpVariants}
            initial="hidden"
            animate={bioInView ? "visible" : "hidden"}
          >
            <div className="space-y-4">
              {personalInfo.bio.split("\n\n").map((paragraph, i) => (
                <p
                  key={i}
                  className="text-[var(--text-secondary)] leading-relaxed text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Quick stats */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              {[
                { label: "Location", value: personalInfo.location },
                { label: "Status", value: personalInfo.availability },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="p-4 rounded-xl surface"
                >
                  <p className="text-xs text-[var(--text-muted)] font-mono mb-1">{label}</p>
                  <p className="text-sm text-[var(--text-primary)] font-semibold">{value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            ref={skillsRef}
            variants={staggerContainerVariants}
            initial="hidden"
            animate={skillsInView ? "visible" : "hidden"}
            className="space-y-6"
          >
            {sortedCategories.map((category) => (
              <motion.div key={category.id} variants={staggerItemVariants}>
                <h3 className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-widest mb-3">
                  {category.categoryName}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <SkillTag key={skill} skill={skill} />
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SkillTag({ skill }: { skill: string }) {
  return (
    <motion.span
      whileHover={{ scale: 1.05, backgroundColor: "var(--accent-glow)" }}
      transition={{ duration: 0.15 }}
      className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] cursor-default transition-colors"
    >
      {skill}
    </motion.span>
  );
}
