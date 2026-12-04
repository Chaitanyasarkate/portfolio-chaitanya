import { ArrowUpRight, Award, BookOpen, Globe, Layers } from "lucide-react";
import {
  CERTIFICATIONS,
  PROFILE,
  PUBLICATION,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
} from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { TechBadgeList } from "./TechBadgeList";

/**
 * Technical stack, certifications, publication, spoken languages, and GitHub activity section.
 */
export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="Skills, certifications, and GitHub activity"
    >
      <SectionHeading title="Skills & Credentials" />

      <div className="space-y-10">
        {/* Categorized Tech Stack */}
        <div className="rounded-lg border border-slate-800/80 bg-slate-800/25 p-5 transition-colors hover:border-slate-700/80">
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-200">
            <Layers className="h-4 w-4 text-teal-300" aria-hidden="true" />
            <span>Technical Stack</span>
          </h3>

          <div className="mt-4 space-y-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category}>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  {group.category}
                </p>
                <TechBadgeList items={group.items} label={group.category} />
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Publication */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-800/80 bg-slate-800/25 p-5 transition-colors hover:border-slate-700/80">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-200">
              <Award className="h-4 w-4 text-teal-300" aria-hidden="true" />
              <span>Certifications</span>
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400/80"
                  />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-lg border border-slate-800/80 bg-slate-800/25 p-5 transition-colors hover:border-slate-700/80">
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-200">
                <BookOpen
                  className="h-4 w-4 text-teal-300"
                  aria-hidden="true"
                />
                <span>{PUBLICATION.type}</span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {PUBLICATION.title}
              </p>
            </div>

            <div className="rounded-lg border border-slate-800/80 bg-slate-800/25 p-5 transition-colors hover:border-slate-700/80">
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-200">
                <Globe className="h-4 w-4 text-teal-300" aria-hidden="true" />
                <span>Languages</span>
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-400">
                {SPOKEN_LANGUAGES.map((entry) => (
                  <li
                    key={entry.language}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="text-slate-200">{entry.language}</span>
                    <span className="text-xs text-slate-500">
                      {entry.proficiency}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* GitHub Contribution Snake Activity */}
        <div className="rounded-lg border border-slate-800/80 bg-slate-800/25 p-5 transition-colors hover:border-slate-700/80">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
              GitHub Contribution Activity
            </h3>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer noopener"
              className="group/link inline-flex items-center text-xs font-medium text-teal-300 hover:underline focus-visible:outline-none"
            >
              <span>@Chaitanyasarkate</span>
              <ArrowUpRight
                className="ml-0.5 h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
          <div className="mt-4 overflow-hidden rounded-md border border-slate-800 bg-slate-950/60 p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PROFILE.contributionSnakeDarkUrl}
              alt="GitHub contribution grid snake animation for Chaitanyasarkate"
              className="h-auto w-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
