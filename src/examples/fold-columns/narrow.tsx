import { FoldColumn, FoldColumns, FoldLink } from "@/components/ui/fold-columns";
import { samplePhoto } from "@/lib/sample-photos";

// Sample photo. Put your own in its place.
export default function FoldColumnsNarrow() {
  return (
    <div className="grid w-full max-w-3xl gap-6 xl:grid-cols-[1fr_16rem]">
      <img src={samplePhoto("workshop")} alt="Hands shaping a bowl on a potter's wheel" className="aspect-video w-full rounded-xl object-cover xl:aspect-auto xl:h-full" />
      <FoldColumns className="self-end">
        <FoldColumn title="Workshops" hint="Six this spring">
          <FoldLink href="#chairs">Bowls in a weekend</FoldLink>
          <FoldLink href="#spoons" badge="Full">Glazing night</FoldLink>
        </FoldColumn>
        <FoldColumn title="The kiln" hint="Hire, firing dates">
          <FoldLink href="#hire">Hire a wheel</FoldLink>
          <FoldLink href="#firing">Firing dates</FoldLink>
        </FoldColumn>
        <FoldColumn title="Find us" hint="Mill Lane 9">
          <FoldLink href="#route">Route and parking</FoldLink>
          <FoldLink href="#hours">Opening hours</FoldLink>
        </FoldColumn>
      </FoldColumns>
    </div>
  );
}
