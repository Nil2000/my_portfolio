import Reveal from "@/components/reveal";

export default function SectionHeader({ title }: { title: string }) {
  return (
    <Reveal>
      <h2 className="mb-5 text-lg font-semibold tracking-tight text-foreground">
        {title}
      </h2>
    </Reveal>
  );
}
