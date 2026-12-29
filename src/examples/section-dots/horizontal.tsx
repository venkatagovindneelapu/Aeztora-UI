import { SectionDots } from "@/components/ui/section-dots";

const sections = [
  { id: "year-2016", title: "2016", figure: "2", text: "People, one van and a borrowed ladder." },
  { id: "year-2018", title: "2018", figure: "40", text: "Roofs in the first full year. Two of them leaked. We went back." },
  { id: "year-2021", title: "2021", figure: "19", text: "Of us now, with our own school for roofers." },
  { id: "year-2024", title: "2024", figure: "1,204", text: "Houses that make more power than they use." },
];

export default function SectionDotsHorizontal() {
  return (
    <div className="relative w-full max-w-sm rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
      <div tabIndex={0} role="region" aria-label="Our years" className="h-64 snap-y snap-mandatory overflow-y-auto rounded-xl outline-none [scrollbar-width:none] focus-visible:ring-3 focus-visible:ring-ring/50">
        {sections.map((section) => (
          <section key={section.id} id={section.id} aria-label={section.title} className="flex h-full snap-start flex-col p-6">
            <p className="text-sm text-muted-foreground tabular-nums">{section.title}</p>
            <p className="mt-2 font-heading text-6xl font-semibold tracking-tighter tabular-nums">{section.figure}</p>
            <p className="mt-2 max-w-64 text-sm leading-relaxed text-muted-foreground">{section.text}</p>
          </section>
        ))}
      </div>
      <SectionDots sections={sections} side="bottom" className="absolute right-4 bottom-4" />
    </div>
  );
}
