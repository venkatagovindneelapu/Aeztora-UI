import { ArchiveIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Pattern } from "@/components/ui/pattern";

export default function PatternDemo() {
  return (
    <div className="relative flex w-full max-w-xl items-center justify-center overflow-hidden rounded-xl border px-4 py-14">
      <Pattern variant="grid" fade="edges" />
      <div className="relative flex w-full max-w-64 flex-col items-center rounded-xl bg-card p-5 text-center text-sm shadow-raised ring-1 ring-foreground/10">
        <div className="mb-3 flex size-9 items-center justify-center rounded-lg border bg-background shadow-control">
          <ArchiveIcon className="size-4" />
        </div>
        <p className="font-medium">No backups yet</p>
        <p className="mt-1 text-balance text-muted-foreground">The first one runs tonight at 02:00.</p>
        <Button variant="outline" size="sm" className="mt-4">
          Back up now
        </Button>
      </div>
    </div>
  );
}
