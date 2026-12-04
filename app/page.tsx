import { MapPin } from "lucide-react";
import { AboutSection } from "@/components/AboutSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SidebarNav } from "@/components/SidebarNav";
import { SkillsSection } from "@/components/SkillsSection";
import { SocialLinks } from "@/components/SocialLinks";
import { SpotlightBackground } from "@/components/SpotlightBackground";
import { PROFILE } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-slate-900 text-slate-400">
      <SpotlightBackground />

      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-16 lg:py-0">
        <a
          href="#content"
          className="absolute left-0 top-0 block -translate-x-full rounded bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 px-4 py-3 text-sm font-bold uppercase tracking-widest text-white focus-visible:translate-x-0 focus-visible:outline-none"
        >
          Skip to Content
        </a>

        <div className="lg:flex lg:justify-between lg:gap-4">
          {/* Left sticky sidebar on desktop (lg+) */}
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
                <a
                  href="#about"
                  className="focus-visible:text-teal-300 focus-visible:outline-none"
                >
                  {PROFILE.name}
                </a>
              </h1>
              <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
                {PROFILE.title}
              </h2>
              <p className="mt-4 max-w-xs leading-normal text-slate-400">
                {PROFILE.tagline}
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </p>

              <SidebarNav />
            </div>

            <SocialLinks />
          </header>

          {/* Right scrollable main content */}
          <main id="content" className="pt-24 lg:w-[52%] lg:py-24">
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <SkillsSection />
          </main>
        </div>
      </div>
    </div>
  );
}
