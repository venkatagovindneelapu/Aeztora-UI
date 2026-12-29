import { FileCard } from "@/components/ui/file-card";
import { samplePhoto } from "@/lib/sample-photos";

export default function FileCardDemo() {
  return (
    <FileCard
      name="Marram survey 2027.pdf"
      detail="2.4 MB, 12 March"
      pageCount={18}
      href="#marram-survey"
      downloadHref="#marram-survey"
      pages={[<Cover key="cover" />, <Text key="text" />, <Chart key="chart" />]}
    />
  );
}

function Cover() {
  return (
    <div className="flex h-full flex-col">
      {/* Sample photo. Put your own in its place. */}
      <img src={samplePhoto("beach-path")} alt="" className="h-1/2 w-full object-cover" />
      <div className="p-3">
        <p className="font-heading text-lg leading-5 font-semibold tracking-tight">How fast is the path sinking?</p>
        <p className="mt-1.5 text-[0.65rem] text-muted-foreground">Eleven years of measuring</p>
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="space-y-1.5 p-3 text-[0.55rem] leading-3">
      <p className="font-heading text-xs font-semibold">1. What we measured</p>
      <p>Forty wooden posts stand along the path, one every 25 metres. Twice a year we note how much of each post is above the sand.</p>
      <p>Since 2016 the seaward half has dropped by 41 cm. The half behind the first dune has gained 6 cm.</p>
      <p className="pt-1 font-heading text-xs font-semibold">2. Where it goes</p>
      <p>Most sand leaves in two or three winter storms, not little by little. The boardwalk from 2021 slowed this down, but only where grass had already taken root.</p>
    </div>
  );
}

function Chart() {
  const drops = [3, 5, 9, 11, 18, 22, 24, 29, 33, 38, 41];
  return (
    <div className="flex h-full flex-col p-3 text-[0.55rem]">
      <p className="font-heading text-xs font-semibold">Lost height in cm</p>
      <div className="mt-2 flex h-28 items-start gap-1 border-t">
        {drops.map((drop, i) => (
          <span key={i} className={i === drops.length - 1 ? "flex-1 bg-brand" : "flex-1 bg-foreground/25"} style={{ height: `${(drop / 41) * 100}%` }} />
        ))}
      </div>
      <p className="mt-1.5 flex justify-between text-muted-foreground"><span>2016</span><span>2026</span></p>
    </div>
  );
}
