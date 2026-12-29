import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Frame } from "@/components/ui/frame";

export default function FrameDemo() {
  return (
    <Frame className="flex w-full max-w-lg flex-col items-center px-6 py-12 text-center">
      <h2 className="text-2xl font-semibold tracking-tight text-balance">Ready when your data is</h2>
      <p className="mt-2 max-w-xs text-sm text-pretty text-muted-foreground">
        Connect a source and get the first report in about four minutes.
      </p>
      <Button className="mt-6">
        Connect a source
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    </Frame>
  );
}
