"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  Github,
  Linkedin,
  Mail,
  FileText,
  Globe,
  Twitter,
} from "lucide-react";
import Image from "next/image";
import type { PersonalInfo, SocialLink } from "@/types";
import { fadeUpVariants } from "@/lib/utils";

const ICON_MAP: Record<string, React.ElementType> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  email: Mail,
  website: Globe,
};

interface HeroSectionProps {
  personalInfo: PersonalInfo;
  socialLinks: SocialLink[];
}

export function HeroSection({ personalInfo, socialLinks }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const yImage = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Grid */}
      <div
        className="absolute inset-0 bg-grid opacity-100 pointer-events-none"
        aria-hidden="true"
      />

      {/* Accent glow orb */}
      <div
        className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6 w-full pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            style={{ y: yText, opacity }}
            className="order-2 lg:order-1"
          >
            {/* Availability Badge */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] text-xs font-mono text-[var(--text-secondary)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)]" />
              </span>
              {personalInfo.availability}
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="font-display text-5xl sm:text-6xl xl:text-7xl text-[var(--text-primary)] leading-[1.05] mb-4"
            >
              {personalInfo.name.split(" ").map((word, i) => (
                <span key={i} className={i % 2 !== 0 ? "accent-text" : ""}>
                  {word}{" "}
                </span>
              ))}
            </motion.h1>

            {/* Role */}
            <motion.p
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.2}
              className="text-lg sm:text-xl text-[var(--text-secondary)] mb-2 font-mono"
            >
              {personalInfo.role}{" "}
              <span className="text-lg sm:text-base text-[var(--text-secondary)] mb-2 font-mono">
                (fresh graduate)
              </span>
            </motion.p>
            {/* Tagline */}
            <motion.p
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.3}
              className="text-base text-[var(--text-secondary)] mb-10 max-w-lg leading-relaxed"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.4}
              className="flex flex-wrap gap-3 mb-10"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--accent)] text-[#0A0A0F] font-body font-semibold text-sm rounded-lg hover:bg-[var(--accent-dim)] transition-colors"
              >
                <Mail size={15} />
                Get in touch
              </a>
              {personalInfo.resumeUrl && (
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] font-body text-sm rounded-lg hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <FileText size={15} />
                  Resume
                </a>
              )}
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              custom={0.5}
              className="flex items-center gap-4"
            >
              {socialLinks.map((link) => {
                const Icon = ICON_MAP[link.icon.toLowerCase()] ?? Globe;
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.platform}
                    className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--accent)] hover:bg-[var(--accent-glow)] transition-all"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Avatar */}
          <motion.div
            style={{ y: yImage, opacity }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Decorative ring */}
              <div
                className="absolute -inset-4 rounded-full border border-[var(--accent)] opacity-20 animate-spin-slow"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-8 rounded-full border border-[var(--border)] opacity-30"
                aria-hidden="true"
              />

              {/* Glow behind avatar */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)",
                  filter: "blur(20px)",
                }}
                aria-hidden="true"
              />

              {/* Avatar image */}
              {personalInfo.avatarUrl ? (
                <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-[var(--accent)] border-opacity-40">
                  <Image
                    src={personalInfo.avatarUrl}
                    alt={personalInfo.name}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 640px) 224px, 288px"
                  />
                </div>
              ) : (
                <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-[var(--accent)] border-opacity-40 bg-[var(--bg-surface)] flex items-center justify-center">
                  <span className="font-display text-6xl text-[var(--accent)]">
                    {personalInfo.name.charAt(0)}
                  </span>
                </div>
              )}

              {/* Location badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] text-xs text-[var(--text-secondary)] font-mono"
              >
                📍 {personalInfo.location}
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-[var(--text-muted)] font-mono">
            scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={14} className="text-[var(--text-muted)]" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
