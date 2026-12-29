import { FoldColumn, FoldColumns, FoldLink } from "@/components/ui/fold-columns";

export default function FoldColumnsDemo() {
  return (
    <FoldColumns defaultOpen={["Boats"]} className="max-w-4xl">
      <FoldColumn title="Boats" hint="Day sailers, tenders">
        <FoldLink href="#day-sailers">Day sailers</FoldLink>
        <FoldLink href="#tenders" badge="New">Tenders</FoldLink>
        <FoldLink href="#used">Used boats</FoldLink>
        <FoldLink href="#kits">Build a kit</FoldLink>
      </FoldColumn>
      <FoldColumn title="The yard" hint="Visits, repairs, winter berths">
        <FoldLink href="#visit">Plan a visit</FoldLink>
        <FoldLink href="#repairs">Repairs</FoldLink>
        <FoldLink href="#berths" badge="4">Winter berths</FoldLink>
        <FoldLink href="#slipway">Slipway times</FoldLink>
      </FoldColumn>
      <FoldColumn title="Learn" hint="Knots, charts, courses">
        <FoldLink href="#knots">Twelve knots</FoldLink>
        <FoldLink href="#charts">Reading a chart</FoldLink>
        <FoldLink href="#courses">Weekend courses</FoldLink>
        <FoldLink href="#manuals">Owner manuals</FoldLink>
      </FoldColumn>
      <FoldColumn title="Company" hint="People, jobs, press">
        <FoldLink href="#people">People</FoldLink>
        <FoldLink href="#jobs" badge="3">Jobs</FoldLink>
        <FoldLink href="#press">Press</FoldLink>
        <FoldLink href="#contact">Contact</FoldLink>
      </FoldColumn>
    </FoldColumns>
  );
}
