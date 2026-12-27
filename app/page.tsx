import type { Metadata } from "next";
import Header from "@/components/header";
import Hero from "@/components/hero";
import GithubContributions from "@/components/github-contributions";
import Experience from "@/components/experience";
import Projects from "@/components/projects";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import LastPlayed from "@/components/last-played";
import { getGithubContributions } from "@/lib/github";
import { getLastPlayed } from "@/lib/spotify";
import { heroData, siteConfig, socialLinks } from "@/data/portfolio";

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteConfig.url,
  name: siteConfig.title,
  description: siteConfig.description,
  inLanguage: "en-US",
  mainEntity: {
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: heroData.role,
    url: siteConfig.url,
    image: new URL(siteConfig.profileImage, siteConfig.url).href,
    sameAs: socialLinks.map((social) => social.url),
  },
};

export default async function Home() {
  const [contributions, lastPlayed] = await Promise.all([
    getGithubContributions(),
    getLastPlayed(),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-60 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      >
        Skip to content
      </a>
      <Header />
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-20 px-4 pt-28 pb-20 outline-none sm:pt-32"
      >
        <Hero />
        <Projects />
        <Experience />
        <GithubContributions data={contributions} />
        {lastPlayed && <LastPlayed track={lastPlayed} />}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
