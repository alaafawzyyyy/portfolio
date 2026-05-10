// ─── Contentful Raw Entry Types ──────────────────────────────────────────────

export interface ContentfulAsset {
  sys: { id: string };
  fields: {
    title: string;
    file: {
      url: string;
      details: { size: number; image?: { width: number; height: number } };
      fileName: string;
      contentType: string;
    };
  };
}

export interface ContentfulEntry<T> {
  sys: { id: string; contentType: { sys: { id: string } } };
  fields: T;
}

// ─── CMS Content Models ───────────────────────────────────────────────────────

export interface PersonalInfoFields {
  name: string;
  role: string;
  tagline: string;
  bio: string;
  location: string;
  availability: string;
  avatarImage: ContentfulAsset;
  resumeFile?: ContentfulAsset;
}

export interface SkillCategoryFields {
  categoryName: string;
  order: number;
  skills: string[];
}

export interface ProjectFields {
  title: string;
  slug: string;
  description: string;
  longDescription?: string;
  coverImage: ContentfulAsset;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  order: number;
}

export interface ExperienceFields {
  company: string;
  role: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  achievements: string[];
  technologies: string[];
  companyLogo?: ContentfulAsset;
  order: number;
}

export interface SocialLinkFields {
  platform: string;
  url: string;
  icon: string;
  order: number;
}

// ─── Normalized App Types ─────────────────────────────────────────────────────

export interface PersonalInfo {
  id: string;
  name: string;
  role: string;
  tagline: string;
  bio: string;
  location: string;
  availability: string;
  avatarUrl: string;
  resumeUrl?: string;
}

export interface SkillCategory {
  id: string;
  categoryName: string;
  order: number;
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription?: string;
  coverImageUrl: string;
  coverImageAlt: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  order: number;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  achievements: string[];
  technologies: string[];
  companyLogoUrl?: string;
  order: number;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: string;
  order: number;
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  skillCategories: SkillCategory[];
  projects: Project[];
  experiences: Experience[];
  socialLinks: SocialLink[];
}

// ─── Contact Form ─────────────────────────────────────────────────────────────

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
