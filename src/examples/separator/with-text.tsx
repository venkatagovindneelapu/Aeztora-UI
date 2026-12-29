import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function SeparatorWithText() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Button variant="outline">Continue with a passkey</Button>
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <Separator className="flex-1" />
        or use your email
        <Separator className="flex-1" />
      </div>
      <div className="flex flex-col gap-2">
        <Input type="email" aria-label="Email" placeholder="you@company.com" />
        <Button>Send me a link</Button>
      </div>
    </div>
  );
}
