"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { useScrollReveal } from "@/hooks";
import { staggerContainerVariants, staggerItemVariants } from "@/lib/utils";
import type { Project } from "@/types";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const { ref, inView } = useScrollReveal(0.1);
  const [showAll, setShowAll] = useState(false);

  const sortedProjects = [...projects].sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return a.order - b.order;
  });

  const displayedProjects = showAll ? sortedProjects : sortedProjects.slice(0, 6);

  return (
    <section id="projects" className="py-24 lg:py-32 relative">
      {/* Grid background */}
      <div
        className="absolute right-0 top-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6 relative">
        <SectionHeader
          label="Work"
          title="Selected projects"
          subtitle="Things I've built and shipped."
        />

        <motion.div
          ref={ref}
          variants={staggerContainerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence>
            {displayedProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        {sortedProjects.length > 6 && (
          <div className="mt-12 text-center">
            <motion.button
              onClick={() => setShowAll((v) => !v)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--border)] rounded-xl text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors font-body"
            >
              {showAll ? "Show less" : `Show all ${sortedProjects.length} projects`}
              <ArrowUpRight size={14} className={showAll ? "rotate-180" : ""} />
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      variants={staggerItemVariants}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative flex flex-col rounded-2xl surface overflow-hidden cursor-default"
    >
      {/* Cover image */}
      <div className="relative h-48 overflow-hidden bg-[var(--bg-surface)]">
        {project.coverImageUrl ? (
          <Image
            src={project.coverImageUrl}
            alt={project.coverImageAlt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-grid bg-[var(--bg-surface)] flex items-center justify-center">
            <span className="font-display text-4xl text-[var(--accent)] opacity-30">
              {project.title.charAt(0)}
            </span>
          </div>
        )}

        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-3 left-3 px-2 py-1 rounded-md bg-[var(--accent)] text-[#0A0A0F] text-[10px] font-mono font-semibold uppercase tracking-wider">
            Featured
          </div>
        )}

        {/* Hover overlay with links */}
        <div className="absolute inset-0 bg-[var(--bg)]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-primary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
              aria-label="View live site"
            >
              <ExternalLink size={15} />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border)] text-[var(--text-primary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
              aria-label="View source code"
            >
              <Github size={15} />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-display text-lg text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent)] transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed flex-1 mb-4">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-[10px] font-mono bg-[var(--bg)] border border-[var(--border)] text-[var(--text-muted)]"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[var(--bg)] border border-[var(--border)] text-[var(--text-muted)]">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
