import { FingerprintIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spotlight } from "@/components/ui/spotlight";

export default function SpotlightDemo() {
  return (
    <div className="relative w-full max-w-sm rounded-xl border bg-card p-6 shadow-raised">
      <Spotlight rest={{ x: 0.12, y: 0 }} />
      <div className="relative">
        <span className="flex size-10 items-center justify-center rounded-lg border bg-background shadow-control">
          <FingerprintIcon aria-hidden className="size-5" />
        </span>
        <h3 className="mt-10 font-heading text-2xl font-semibold tracking-tight text-balance">Sign in with a touch</h3>
        <p className="mt-2 text-sm text-muted-foreground">Your key stays on this device. We only ever see that it matched.</p>
        <Button className="mt-6" variant="outline">Add a passkey</Button>
      </div>
    </div>
  );
}
