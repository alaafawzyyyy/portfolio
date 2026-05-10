"use client";

import { Github, Linkedin, Twitter, Globe, Mail } from "lucide-react";
import type { PersonalInfo, SocialLink } from "@/types";

const ICON_MAP: Record<string, React.ElementType> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  website: Globe,
  email: Mail,
};

interface FooterProps {
  personalInfo: PersonalInfo;
  socialLinks: SocialLink[];
}

export function Footer({ personalInfo, socialLinks }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[var(--text-muted)]">
          © {year} {personalInfo.name}. All rights reserved..
        </p>

        <div className="flex items-center gap-4">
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
                <Icon size={16} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
