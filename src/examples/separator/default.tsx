import { Separator } from "@/components/ui/separator";

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-sm text-sm">
      <div className="flex flex-col gap-1">
        <p className="font-medium">Riverside branch</p>
        <p className="text-muted-foreground">Open today from 8:00 to 19:00.</p>
      </div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4">
        <span>Directions</span>
        <Separator orientation="vertical" />
        <span>Book a desk</span>
        <Separator orientation="vertical" />
        <span>Call us</span>
      </div>
    </div>
  );
}
