import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function LabelDemo() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="remember" defaultChecked />
      <Label htmlFor="remember">Remember this device for 30 days</Label>
    </div>
  );
}
