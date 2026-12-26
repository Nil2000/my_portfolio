export default function SectionHeader({ title }: { title: string }) {
  return (
    <h2 className="mb-5 text-lg font-semibold tracking-tight text-foreground">
      {title}
    </h2>
  );
}
