import { ArrowUpRight, GraduationCap } from "lucide-react";
import { EDUCATION, EXPERIENCES, PROFILE } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { TechBadgeList } from "./TechBadgeList";

/**
 * Experience & Education timeline section with accessible hover cards and resume link.
 */
export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="Work experience and education"
    >
      <SectionHeading title="Experience" />

      <div>
        <ol className="group/list">
          {EXPERIENCES.map((exp) => (
            <li key={`${exp.company}-${exp.period}`} className="mb-12">
              <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />

                <header
                  className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2"
                  aria-label={exp.period}
                >
                  {exp.period}
                </header>

                <div className="z-10 sm:col-span-6">
                  <h3 className="font-medium leading-snug text-slate-200">
                    <span className="inline-flex items-baseline font-medium leading-tight text-slate-200 transition-colors group-hover:text-teal-300 text-base">
                      {exp.role} · {exp.company}
                    </span>
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {exp.location}
                  </p>
                  <p className="mt-2 text-sm leading-normal text-slate-400">
                    {exp.summary}
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-sm leading-normal text-slate-400">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-400"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <TechBadgeList items={exp.technologies} />
                </div>
              </div>
            </li>
          ))}

          {EDUCATION.map((edu) => (
            <li key={`${edu.institution}-${edu.degree}`} className="mb-12">
              <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />

                <header
                  className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2"
                  aria-label={edu.period}
                >
                  {edu.period}
                </header>

                <div className="z-10 sm:col-span-6">
                  <h3 className="flex items-center gap-2 font-medium leading-snug text-slate-200 transition-colors group-hover:text-teal-300">
                    <GraduationCap
                      className="h-4 w-4 shrink-0 text-teal-300"
                      aria-hidden="true"
                    />
                    <span>{edu.institution}</span>
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {edu.degree} —{" "}
                    <span className="text-slate-300">{edu.field}</span>
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12">
          <a
            className="group/link inline-flex items-baseline text-base font-semibold leading-tight text-slate-200 transition-colors hover:text-teal-300 focus-visible:text-teal-300 focus-visible:outline-none"
            href={PROFILE.resumePath}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="View Full Resume (opens in a new tab)"
          >
            <span>
              View Full{" "}
              <span className="inline-block">
                Resume
                <ArrowUpRight
                  className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
