import { ArrowUpRight, FolderGit2, Star } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";
import { TechBadgeList } from "./TechBadgeList";

/**
 * Projects section displaying featured GitHub & live deployed projects with
 * stretched accessible card links and hover glow treatments.
 */
export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="Selected projects"
    >
      <SectionHeading title="Projects" />

      <div>
        <ul className="group/list">
          {PROJECTS.map((project) => {
            const primaryHref = project.liveUrl || project.repoUrl;
            const showSeparateRepo =
              Boolean(project.liveUrl) && project.liveUrl !== project.repoUrl;

            return (
              <li key={project.title} className="mb-12">
                <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                  <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />

                  <div className="z-10 sm:order-2 sm:col-span-6">
                    <h3>
                      <a
                        className="group/link inline-flex items-baseline text-base font-medium leading-tight text-slate-200 transition-colors hover:text-teal-300 focus-visible:text-teal-300 focus-visible:outline-none"
                        href={primaryHref}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`${project.title} (opens in a new tab)`}
                      >
                        <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                        <span>
                          {project.title}
                          {project.subtitle ? (
                            <span className="font-normal text-slate-400">
                              {" "}
                              · {project.subtitle}
                            </span>
                          ) : null}
                          <ArrowUpRight
                            className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
                            aria-hidden="true"
                          />
                        </span>
                      </a>
                    </h3>

                    <p className="mt-2 text-sm leading-normal text-slate-400">
                      {project.description}
                    </p>

                    {(showSeparateRepo || project.stars) && (
                      <div className="relative z-10 mt-2.5 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-300">
                        {showSeparateRepo && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-teal-300 focus-visible:text-teal-300 focus-visible:outline-none"
                          >
                            <FolderGit2
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>Source Code</span>
                          </a>
                        )}
                        {project.stars ? (
                          <span className="inline-flex items-center gap-1 text-slate-400">
                            <Star
                              className="h-3.5 w-3.5 fill-current text-teal-300"
                              aria-hidden="true"
                            />
                            <span>{project.stars}</span>
                          </span>
                        ) : null}
                      </div>
                    )}

                    <TechBadgeList items={project.technologies} />
                  </div>

                  <div className="z-10 flex items-start sm:order-1 sm:col-span-2 sm:translate-y-1">
                    <span className="inline-flex items-center gap-1.5 rounded border border-slate-700/80 bg-slate-800/60 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-teal-300/90 transition-colors group-hover:border-teal-300/40">
                      {project.liveUrl ? "Live" : "Repo"}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-12">
          <a
            className="group/link inline-flex items-center text-base font-semibold leading-tight text-slate-200 transition-colors hover:text-teal-300 focus-visible:text-teal-300 focus-visible:outline-none"
            href={`${PROFILE.socials.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="View All Repositories on GitHub (opens in a new tab)"
          >
            <span className="border-b border-transparent pb-px transition group-hover/link:border-teal-300">
              View All Repositories on GitHub
            </span>
            <ArrowUpRight
              className="ml-1 inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
