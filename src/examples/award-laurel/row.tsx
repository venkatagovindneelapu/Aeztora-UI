import { AwardLaurel, AwardLaurelLabel, AwardLaurelTitle } from "@/components/ui/award-laurel";

// Made-up awards.
const awards = [
  { title: "No. 1", from: "Kitchen apps, spring list" },
  { title: "4.9 of 5", from: "8,214 ratings in the store" },
  { title: "Editor's pick", from: "Tableware Weekly" },
];

export default function AwardLaurelRowDemo() {
  return (
    <ul className="flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-6">
      {awards.map((award) => (
        <li key={award.title}>
          <AwardLaurel size="sm" leaves={7}>
            <AwardLaurelTitle className="whitespace-nowrap">{award.title}</AwardLaurelTitle>
            <AwardLaurelLabel className="max-w-24">{award.from}</AwardLaurelLabel>
          </AwardLaurel>
        </li>
      ))}
    </ul>
  );
}
