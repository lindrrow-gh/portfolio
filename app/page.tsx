import { AboutSection } from "./components/about-section";
import { ContactSection } from "./components/contact-section";
import { ExperienceSection } from "./components/experience-section";
import { HeroSection } from "./components/hero-section";
import { SiteFooter } from "./components/site-chrome";
import { SiteHeader } from "./components/site-header";
import { SkillsSection } from "./components/skills-section";
import { TestimonialsSection } from "./components/testimonials-section";
import { WorkSection } from "./components/work-section";
import { getPortfolioContent } from "./data/portfolio-repository";

export default async function Home() {
  const { projects, experiences } = await getPortfolioContent();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <AboutSection />
        <WorkSection projects={projects} />
        <ExperienceSection experience={experiences} />
        <SkillsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
