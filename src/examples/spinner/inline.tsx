import { CheckIcon } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { Tray, TrayFooter, TraySheet } from "@/components/ui/tray";

export default function SpinnerInline() {
  return (
    <Tray className="w-full max-w-xs">
      <TraySheet className="flex flex-col gap-2.5 p-3">
        <p className="flex items-center gap-2 text-muted-foreground">
          <CheckIcon className="size-4 text-success" />
          Read 214 rows
        </p>
        <p className="flex items-center gap-2 text-muted-foreground">
          <CheckIcon className="size-4 text-success" />
          Matched the columns
        </p>
        <p className="flex items-center gap-2 font-medium">
          <Spinner variant="ring" aria-hidden />
          Saving to customers
        </p>
      </TraySheet>
      <TrayFooter>
        <Spinner variant="dots" aria-label="Import running" />
        About 20 seconds left
      </TrayFooter>
    </Tray>
  );
}
