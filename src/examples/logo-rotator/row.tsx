import { LogoRotator } from "@/components/ui/logo-rotator";

// Made-up magazines, set in type.
const papers = [
  <span key="1" className="font-serif text-lg italic">Harbour</span>,
  <span key="2" className="text-sm font-bold tracking-[0.3em] uppercase">Grid</span>,
  <span key="3" className="font-mono text-sm">off/hours</span>,
  <span key="4" className="font-serif text-lg font-bold tracking-tight">The Loom</span>,
  <span key="5" className="text-lg font-light tracking-tight">Nine Yards</span>,
  <span key="6" className="font-serif text-base font-bold uppercase">Almanac</span>,
  <span key="7" className="text-base font-black tracking-tighter">SALT</span>,
];

export default function LogoRotatorRowDemo() {
  return (
    <div className="w-full max-w-lg rounded-xl bg-card px-5 pt-5 pb-2 text-card-foreground shadow-raised ring-1 ring-foreground/10">
      <p className="mb-3 text-sm text-muted-foreground">Written about in</p>
      <LogoRotator places={4} columns={4} interval={1700} label="Written about in" className="[&_[data-slot=logo-rotator-place]]:h-16 [&_[data-slot=logo-rotator-place]]:bg-card">
        {papers}
      </LogoRotator>
    </div>
  );
}
