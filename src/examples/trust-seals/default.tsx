import { AccessibilityIcon, LockKeyholeIcon, MapPinIcon, ScanSearchIcon } from "lucide-react";
import { TrustSeal, TrustSeals } from "@/components/ui/trust-seals";

// Sample seals with made-up auditors. Only show what was really checked.
export default function TrustSealsDemo() {
  return (
    <TrustSeals className="max-w-xl">
      <TrustSeal
        icon={<ScanSearchIcon />}
        title="Yearly audit"
        note="Passed 2024"
        petals={24}
        facts={[
          { label: "Checked by", value: "Marsh & Lund" },
          { label: "Last report", value: "Sep 18, 2024" },
          { label: "Open points", value: "0" },
        ]}
      >
        An outside firm reads our books, our code and our door locks once a year.
      </TrustSeal>
      <TrustSeal
        icon={<LockKeyholeIcon />}
        title="Attack tested"
        note="Twice a year"
        petals={18}
        facts={[
          { label: "Tested by", value: "Redwall Labs" },
          { label: "Last test", value: "Nov 5, 2024" },
          { label: "Found and fixed", value: "3 of 3" },
        ]}
      >
        We pay people to break in. They write down how, and we close it before anyone else tries.
      </TrustSeal>
      <TrustSeal
        icon={<MapPinIcon />}
        title="Stored in Europe"
        note="Two sites"
        petals={32}
        facts={[
          { label: "Main site", value: "Tampere" },
          { label: "Copy", value: "Ghent, every 5 min" },
        ]}
      >
        Your data is written in Finland and copied to Belgium. It never leaves.
      </TrustSeal>
      <TrustSeal
        icon={<AccessibilityIcon />}
        title="Open to everyone"
        note="Level AA"
        petals={14}
        facts={[
          { label: "Tested with", value: "11 screen reader users" },
          { label: "Last round", value: "Oct 2, 2024" },
        ]}
      >
        Every screen works with a keyboard, with a screen reader and at double text size.
      </TrustSeal>
    </TrustSeals>
  );
}
