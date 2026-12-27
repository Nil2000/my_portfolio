import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import Reveal from "@/components/reveal";
import TextLink from "@/components/text-link";
import {
  contactData,
  heroData,
  isExternalUrl,
  resumeUrl,
  siteConfig,
  socialLinks,
} from "@/data/portfolio";

function Strong({ children }: { children: ReactNode }) {
  return <span className="text-foreground">{children}</span>;
}

export default function Hero() {
  return (
    <section id="intro" className="flex flex-col gap-6">
      <Reveal className="flex items-center gap-4">
        <Image
          src={siteConfig.profileImage}
          alt=""
          width={56}
          height={56}
          loading="eager"
          className="size-14 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-[2rem] sm:leading-9">
            {heroData.name}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground">
            <p>{heroData.role}</p>
            {heroData.status.available && (
              <p className="flex items-center gap-2 text-sm text-foreground">
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full bg-status"
                />
                {heroData.status.label}
              </p>
            )}
          </div>
        </div>
      </Reveal>

      <div className="flex flex-col gap-4 text-[1.0625rem] leading-relaxed text-pretty text-muted-foreground">
        <Reveal step={1}>
          <p>
            I&apos;m a <Strong>full-stack engineer</Strong> who ships the queue,
            the worker, and the UI on top of them. Mostly{" "}
            <Strong>TypeScript</Strong>: React and Next.js up front, Node.js and
            Bun behind.
          </p>
        </Reveal>
        <Reveal step={2}>
          <p>
            Most of what I build has slow work behind it, like background jobs,
            media processing, and live updates over WebSockets. I lean on{" "}
            <Strong>PostgreSQL</Strong>, <Strong>Redis</Strong>, and{" "}
            <Strong>Docker</Strong> to keep it moving.
          </p>
        </Reveal>
        <Reveal step={3}>
          <p>
            Reach me via{" "}
            <TextLink href={`mailto:${contactData.email}`} icon="Mail">
              email
            </TextLink>
            {isExternalUrl(contactData.bookingUrl) && (
              <>
                {" "}
                or{" "}
                <TextLink href={contactData.bookingUrl} icon="Calendar">
                  book a call
                </TextLink>
              </>
            )}
            .
          </p>
        </Reveal>
        <Reveal step={4}>
          <p>
            Find me on{" "}
            {socialLinks.map((link, index) => (
              <Fragment key={link.platform}>
                {index > 0 && ", "}
                <TextLink href={link.url} icon={link.icon}>
                  {link.platform}
                </TextLink>
              </Fragment>
            ))}
            {isExternalUrl(resumeUrl) && (
              <>
                , or read my{" "}
                <TextLink href={resumeUrl} icon="File">
                  résumé
                </TextLink>
              </>
            )}
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
