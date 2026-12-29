import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LabelRequired() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      <div className="grid gap-2">
        <Label htmlFor="company" required>
          Company
        </Label>
        <Input id="company" required autoComplete="organization" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="vat" optional>
          VAT number
        </Label>
        <Input id="vat" placeholder="GB 123 4567 89" />
      </div>
    </div>
  );
}
