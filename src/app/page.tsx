import { fetchAllPortfolioData } from "@/lib/contentful";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CMSFallback } from "@/components/ui/CMSFallback";

export const revalidate = 60; // ISR: revalidate every 60 seconds

export default async function Home() {
  const data = await fetchAllPortfolioData();

  if (!data) {
    return <CMSFallback />;
  }

  const { personalInfo, skillCategories, projects, experiences, socialLinks } =
    data;

  return (
    <div className="noise-overlay">
      <Navbar personalInfo={personalInfo} socialLinks={socialLinks} />
      <main className="page-enter">
        <HeroSection personalInfo={personalInfo} socialLinks={socialLinks} />
        <AboutSection
          personalInfo={personalInfo}
          skillCategories={skillCategories}
        />
        <ProjectsSection projects={projects} />
        <ExperienceSection experiences={experiences} />
        <ContactSection personalInfo={personalInfo} socialLinks={socialLinks} />
      </main>
      <Footer personalInfo={personalInfo} socialLinks={socialLinks} />
    </div>
  );
}
