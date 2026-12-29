import { Grain } from "@/components/ui/grain";

export default function GrainDemo() {
  return (
    <article className="relative flex aspect-4/5 w-full max-w-xs flex-col justify-between overflow-hidden bg-brand p-6 text-brand-foreground shadow-floating">
      <Grain tone="brand-foreground" strength={0.3} soft />
      <div className="relative flex justify-between font-mono text-xs tracking-widest uppercase">
        <span>Kornhal</span>
        <span>14.02</span>
      </div>
      <h3 className="relative font-heading text-6xl leading-[0.88] font-semibold tracking-tighter">Low<br />light<br />choir</h3>
      <p className="relative border-t border-current/40 pt-3 text-sm">Forty voices, one microphone. Doors at 19:30.</p>
    </article>
  );
}
