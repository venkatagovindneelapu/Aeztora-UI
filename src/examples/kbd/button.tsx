import { Button } from "@/components/ui/button";
import { Kbd, KbdShortcut } from "@/components/ui/kbd";

export default function KbdButton() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button className="pr-1.5">
        Send reply
        <KbdShortcut keys="mod+enter" className="gap-0.5" />
      </Button>
      <Button variant="outline" className="pr-1.5">
        Cancel
        <Kbd>Esc</Kbd>
      </Button>
    </div>
  );
}
