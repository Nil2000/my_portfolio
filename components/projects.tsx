import Image from "next/image";
import Reveal from "@/components/reveal";
import SectionHeader from "@/components/section-header";
import SkillIcon from "@/components/skill-icon";
import TextLink from "@/components/text-link";
import TravelingTooltip from "@/components/traveling-tooltip";
import { projects, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function Preview({ project }: { project: Project }) {
  const frame =
    "aspect-video w-full rounded-lg border border-border bg-muted object-cover";

  if (project.video) {
    return (
      <video
        src={project.video}
        poster={project.image}
        aria-label={`${project.title} demo recording`}
        controls
        muted
        playsInline
        preload="none"
        className={frame}
      />
    );
  }

  return (
    <Image
      src={project.image}
      alt={`${project.title} screenshot`}
      width={1280}
      height={720}
      sizes={
        project.featured
          ? "(min-width: 672px) 640px, 100vw"
          : "(min-width: 672px) 308px, 100vw"
      }
      className={frame}
    />
  );
}

function TechStack({ project }: { project: Project }) {
  return (
    <div className="mt-auto pt-2.5">
      <p className="sr-only">Built with {project.technologies.join(", ")}</p>
      <div aria-hidden="true">
        <TravelingTooltip
          id={`${project.id}-tech-tip`}
          className="-ms-1.5 flex-wrap"
        >
          {project.technologies.map((name) => (
            <span
              key={name}
              data-tooltip={name}
              className="t-tt-trigger inline-flex size-8 shrink-0 items-center justify-center text-foreground [&_svg]:size-5"
            >
              <SkillIcon name={name} />
            </span>
          ))}
        </TravelingTooltip>
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col gap-4">
      <Preview project={project} />
      <div className="flex flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-semibold text-foreground">{project.title}</h3>
          <div className="flex gap-4 text-sm">
            {project.liveUrl && (
              <TextLink
                href={project.liveUrl}
                aria-label={`${project.title} live site`}
              >
                Live
              </TextLink>
            )}
            {project.repoUrl && (
              <TextLink
                href={project.repoUrl}
                aria-label={`${project.title} source code`}
              >
                Source
              </TextLink>
            )}
          </div>
        </div>
        <p className="text-[0.9375rem] leading-relaxed text-pretty text-muted-foreground">
          {project.summary}
        </p>
        <TechStack project={project} />
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <SectionHeader title="Projects" />
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal
            key={project.id}
            // The featured card leads; the pairs below it enter left, then right.
            step={project.featured ? 0 : (index - 1) % 2}
            className={cn(project.featured && "sm:col-span-2")}
          >
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
