import Reveal from "@/components/reveal";
import SectionHeader from "@/components/section-header";
import { Button } from "@/components/ui/button";
import { contactData, isExternalUrl } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact">
      <SectionHeader title={contactData.heading} />
      <Reveal step={1}>
        <p className="-mt-2 mb-5 max-w-prose leading-relaxed text-pretty text-muted-foreground">
          {contactData.description}
        </p>
      </Reveal>
      <Reveal step={2} className="flex flex-wrap gap-3">
        <Button asChild size="lg" className="px-3.5">
          <a href={`mailto:${contactData.email}`}>Email me</a>
        </Button>
        {isExternalUrl(contactData.bookingUrl) && (
          <Button asChild size="lg" variant="outline" className="px-3.5">
            <a
              href={contactData.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a call
            </a>
          </Button>
        )}
      </Reveal>
    </section>
  );
}
