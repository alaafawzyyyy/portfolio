import { createClient } from "contentful";
import type {
  PersonalInfo,
  SkillCategory,
  Project,
  Experience,
  SocialLink,
  PortfolioData,
  ContentfulAsset,
  PersonalInfoFields,
  SkillCategoryFields,
  ProjectFields,
  ExperienceFields,
  SocialLinkFields,
} from "@/types";

// ─── Client ───────────────────────────────────────────────

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  accessToken: process.env.CONTENTFUL_ACCESS_TOKEN!,
});

// ─── Asset Helper ─────────────────────────────────────────

function assetUrl(asset?: ContentfulAsset): string {
  if (!asset?.fields?.file?.url) return "";
  const url = asset.fields.file.url;
  return url.startsWith("//") ? `https:${url}` : url;
}

// ─── Normalizers ──────────────────────────────────────────

function normalizePersonalInfo(entry: {
  sys: { id: string };
  fields: PersonalInfoFields;
}): PersonalInfo {
  return {
    id: entry.sys.id,
    name: entry.fields.name,
    role: entry.fields.role,
    tagline: entry.fields.tagline,
    bio: entry.fields.bio,
    location: entry.fields.location,
    availability: entry.fields.availability,
    avatarUrl: assetUrl(entry.fields.avatarImage),
    resumeUrl: entry.fields.resumeFile
      ? assetUrl(entry.fields.resumeFile)
      : undefined,
  };
}

function normalizeSkillCategory(entry: {
  sys: { id: string };
  fields: SkillCategoryFields;
}): SkillCategory {
  return {
    id: entry.sys.id,
    categoryName: entry.fields.categoryName,
    order: entry.fields.order,
    skills: entry.fields.skills ?? [],
  };
}

function normalizeProject(entry: {
  sys: { id: string };
  fields: ProjectFields;
}): Project {
  return {
    id: entry.sys.id,
    title: entry.fields.title,
    slug: entry.fields.slug,
    description: entry.fields.description,
    longDescription: entry.fields.longDescription,
    coverImageUrl: assetUrl(entry.fields.coverImage),
    coverImageAlt:
      entry.fields.coverImage?.fields?.title ?? entry.fields.title,
    techStack: entry.fields.techStack ?? [],
    liveUrl: entry.fields.liveUrl,
    githubUrl: entry.fields.githubUrl,
    featured: entry.fields.featured ?? false,
    order: entry.fields.order ?? 0,
  };
}

function normalizeExperience(entry: {
  sys: { id: string };
  fields: ExperienceFields;
}): Experience {
  return {
    id: entry.sys.id,
    company: entry.fields.company,
    role: entry.fields.role,
    startDate: entry.fields.startDate,
    endDate: entry.fields.endDate,
    current: entry.fields.current ?? false,
    description: entry.fields.description,
    achievements: entry.fields.achievements ?? [],
    technologies: entry.fields.technologies ?? [],
    companyLogoUrl: entry.fields.companyLogo
      ? assetUrl(entry.fields.companyLogo)
      : undefined,
    order: entry.fields.order ?? 0,
  };
}

function normalizeSocialLink(entry: {
  sys: { id: string };
  fields: SocialLinkFields;
}): SocialLink {
  return {
    id: entry.sys.id,
    platform: entry.fields.platform,
    url: entry.fields.url,
    icon: entry.fields.icon,
    order: entry.fields.order ?? 0,
  };
}

// ─── Fetch Functions ──────────────────────────────────────

export async function fetchPersonalInfo(): Promise<PersonalInfo | null> {
  const entries = await client.getEntries<any>({
    content_type: "personalInfo",
    limit: 1,
  });

  if (!entries.items.length) return null;

  return normalizePersonalInfo(
    entries.items[0] as unknown as {
      sys: { id: string };
      fields: PersonalInfoFields;
    }
  );
}

export async function fetchSkillCategories(): Promise<SkillCategory[]> {
  const entries = await client.getEntries<any>({
    content_type: "skillCategory",
    order: ["fields.order"],
  });

  return entries.items.map((item) =>
    normalizeSkillCategory(
      item as unknown as {
        sys: { id: string };
        fields: SkillCategoryFields;
      }
    )
  );
}

export async function fetchProjects(): Promise<Project[]> {
  const entries = await client.getEntries<any>({
    content_type: "project",
    order: ["fields.order"],
  });

  return entries.items.map((item) =>
    normalizeProject(
      item as unknown as {
        sys: { id: string };
        fields: ProjectFields;
      }
    )
  );
}

export async function fetchExperiences(): Promise<Experience[]> {
  const entries = await client.getEntries<any>({
    content_type: "experience",
    order: ["fields.order"],
  });

  return entries.items.map((item) =>
    normalizeExperience(
      item as unknown as {
        sys: { id: string };
        fields: ExperienceFields;
      }
    )
  );
}

export async function fetchSocialLinks(): Promise<SocialLink[]> {
  const entries = await client.getEntries<any>({
    content_type: "socialLink",
    order: ["fields.order"],
  });

  return entries.items.map((item) =>
    normalizeSocialLink(
      item as unknown as {
        sys: { id: string };
        fields: SocialLinkFields;
      }
    )
  );
}

// ─── Full Portfolio Data ─────────────────────────────────

export async function fetchAllPortfolioData(): Promise<PortfolioData | null> {
  try {
    const [personalInfo, skillCategories, projects, experiences, socialLinks] =
      await Promise.all([
        fetchPersonalInfo(),
        fetchSkillCategories(),
        fetchProjects(),
        fetchExperiences(),
        fetchSocialLinks(),
      ]);

    if (!personalInfo) return null;

    return {
      personalInfo,
      skillCategories,
      projects,
      experiences,
      socialLinks,
    };
  } catch (error) {
    console.error("Failed to fetch portfolio data:", error);
    return null;
  }
}