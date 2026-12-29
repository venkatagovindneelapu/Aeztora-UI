import { ArchiveIcon, GitBranchIcon, KeyRoundIcon, RadioTowerIcon } from "lucide-react";
import { Spotlight, SpotlightArea } from "@/components/ui/spotlight";

const items = [
  { title: "Branch previews", text: "Every branch gets its own address.", icon: GitBranchIcon },
  { title: "Six regions", text: "Requests go to the closest one.", icon: RadioTowerIcon },
  { title: "Daily copies", text: "Kept for 30 days, back in a minute.", icon: ArchiveIcon },
  { title: "Scoped keys", text: "One key per job, with an end date.", icon: KeyRoundIcon },
];

export default function SpotlightGroup() {
  return (
    <SpotlightArea className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <a key={item.title} href="#spotlight" className="relative rounded-xl border bg-card p-5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
          <Spotlight size={360} strength={0.14} />
          <span className="relative block">
            <item.icon aria-hidden className="size-4.5 text-muted-foreground" />
            <span className="mt-6 block text-sm font-medium">{item.title}</span>
            <span className="mt-1 block text-sm text-muted-foreground">{item.text}</span>
          </span>
        </a>
      ))}
    </SpotlightArea>
  );
}
