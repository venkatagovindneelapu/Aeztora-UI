import { Field, FieldLabel } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

export default function SwitchDemo() {
  return (
    <Field orientation="horizontal" className="w-auto">
      <Switch id="quiet-hours" defaultChecked />
      <FieldLabel htmlFor="quiet-hours">Quiet hours</FieldLabel>
    </Field>
  );
}
