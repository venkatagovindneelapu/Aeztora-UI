import { AwardLaurel, AwardLaurelLabel, AwardLaurelTitle } from "@/components/ui/award-laurel";

// A made-up award.
export default function AwardLaurelDemo() {
  return (
    <AwardLaurel size="lg">
      <AwardLaurelLabel>Nordic Tool Prize</AwardLaurelLabel>
      <AwardLaurelTitle>Best of 2024</AwardLaurelTitle>
      <AwardLaurelLabel>Chosen from 316 entries</AwardLaurelLabel>
    </AwardLaurel>
  );
}
