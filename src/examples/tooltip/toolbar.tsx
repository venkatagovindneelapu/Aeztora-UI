import { BoldIcon, ItalicIcon, LinkIcon, ListIcon, UnderlineIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const tools = [
  { label: "Bold", icon: BoldIcon, key: "B" },
  { label: "Italic", icon: ItalicIcon, key: "I" },
  { label: "Underline", icon: UnderlineIcon, key: "U" },
  { label: "Add link", icon: LinkIcon, key: "K" },
  { label: "List", icon: ListIcon, key: "L" },
];

export default function TooltipToolbar() {
  return (
    <TooltipProvider delay={400}>
      <div className="flex gap-0.5 rounded-xl border bg-card p-1 shadow-raised">
        {tools.map(({ label, icon: Icon, key }) => (
          <Tooltip key={label}>
            <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label={label} />}>
              <Icon />
            </TooltipTrigger>
            <TooltipContent sideOffset={9}>
              {label}
              <KbdGroup>
                <Kbd>Ctrl</Kbd>
                <Kbd>{key}</Kbd>
              </KbdGroup>
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
