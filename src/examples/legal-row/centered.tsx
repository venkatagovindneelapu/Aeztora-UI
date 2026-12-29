import { LegalLink, LegalRow } from "@/components/ui/legal-row";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LegalRowCentered() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input type="email" aria-label="Work email" placeholder="Work email" autoComplete="email" />
      <Button>Continue</Button>
      <LegalRow align="center" className="pt-2">
        <LegalLink href="#terms">Terms</LegalLink>
        <LegalLink href="#privacy">Privacy</LegalLink>
        <LegalLink href="#help">Help signing in</LegalLink>
      </LegalRow>
    </div>
  );
}
