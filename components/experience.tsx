import Reveal from "@/components/reveal";
import SectionHeader from "@/components/section-header";
import TextLink from "@/components/text-link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience">
      <SectionHeader title="Experience" />
      <Reveal step={1}>
        <Accordion
          type="multiple"
          defaultValue={[experiences[0].id]}
          className="-mt-4 -mb-4"
        >
          {experiences.map((job) => (
            <AccordionItem key={job.id} value={job.id}>
              <AccordionTrigger className="group -mx-[9px] items-center gap-3 px-2 py-4 text-start hover:no-underline">
                <span className="flex min-w-0 flex-1 flex-col gap-x-4 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="text-base">
                    <span className="font-semibold transition-colors group-hover:text-status-ink">
                      {job.company}
                    </span>
                    <span className="block font-normal text-muted-foreground">
                      {job.role}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-xs font-normal text-muted-foreground">
                    {job.period}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 pb-6 text-[0.9375rem] leading-relaxed text-muted-foreground [&_p]:mb-0!">
                <ul className="flex list-disc flex-col gap-2 ps-5 marker:text-muted-foreground">
                  {job.highlights.map((highlight) => (
                    <li key={highlight} className="text-pretty">
                      {highlight}
                    </li>
                  ))}
                </ul>
                <p className="text-[0.8125rem]">
                  {job.technologies.join(", ")}
                </p>
                <TextLink href={job.companyUrl} className="w-fit text-sm">
                  Visit {job.company}
                </TextLink>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}
