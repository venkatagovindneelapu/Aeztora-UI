import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const places = [
  { label: "Top", side: "top", align: "center" },
  { label: "Right", side: "right", align: "center" },
  { label: "Bottom start", side: "bottom", align: "start" },
  { label: "Bottom end", side: "bottom", align: "end" },
] as const;

export default function PopoverPlacement() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {places.map(({ label, side, align }) => (
        <Popover key={label}>
          <PopoverTrigger render={<Button variant="outline" />}>{label}</PopoverTrigger>
          <PopoverContent side={side} align={align} className="w-52">
            <p className="text-muted-foreground">
              Moves to another side by itself when there is no room here.
            </p>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}
