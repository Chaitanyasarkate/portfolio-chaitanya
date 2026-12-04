import { PROFILE } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

/**
 * About section combining Chaitanya's engineering focus, DevOps exploration,
 * Android background, and problem-solving interests.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="About me"
    >
      <SectionHeading title="About" />

      <div className="space-y-4 text-slate-400">
        <p>
          I&apos;m a developer based in{" "}
          <span className="font-medium text-slate-200">
            Pune, Maharashtra, India
          </span>{" "}
          focused on{" "}
          <span className="font-medium text-slate-200">
            full-stack engineering, Android development, DevOps, and automation
          </span>
          . I enjoy building, automating, and understanding how software works
          from the system level up.
        </p>

        <p>
          Lately, I&apos;ve been exploring{" "}
          <span className="font-medium text-slate-200">
            distributed systems, low-level development, and cloud infrastructure
          </span>{" "}
          — shipping projects powered by{" "}
          <span className="font-medium text-slate-200">FastAPI</span>,{" "}
          <span className="font-medium text-slate-200">PostgreSQL</span>,{" "}
          <span className="font-medium text-slate-200">MinIO S3</span>,{" "}
          <span className="font-medium text-slate-200">Docker</span>,{" "}
          <span className="font-medium text-slate-200">Jenkins</span>, and{" "}
          <span className="font-medium text-slate-200">GitHub Actions</span>,
          alongside native Android work in{" "}
          <span className="font-medium text-slate-200">Java &amp; Firebase</span>
          .
        </p>

        <p>
          I hold a B.E. in Information Technology from{" "}
          <span className="font-medium text-slate-200">
            Savitribai Phule Pune University
          </span>{" "}
          and a Diploma in Computer Engineering from{" "}
          <span className="font-medium text-slate-200">MSBTE</span>. Outside of
          shipping apps and automating workflows with{" "}
          <span className="font-medium text-slate-200">n8n</span>, you&apos;ll
          find me sharpening algorithms on{" "}
          <a
            href={PROFILE.socials.leetcode}
            target="_blank"
            rel="noreferrer noopener"
            className="font-medium text-slate-200 transition-colors hover:text-teal-300 focus-visible:text-teal-300 focus-visible:outline-none"
          >
            LeetCode
          </a>{" "}
          and publishing code on{" "}
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer noopener"
            className="font-medium text-slate-200 transition-colors hover:text-teal-300 focus-visible:text-teal-300 focus-visible:outline-none"
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}
