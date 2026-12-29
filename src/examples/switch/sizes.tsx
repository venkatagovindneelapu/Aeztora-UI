import { Field, FieldLabel } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

export default function SwitchSizes() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <Field orientation="horizontal" className="w-auto">
        <Switch id="size-sm" size="sm" defaultChecked />
        <FieldLabel htmlFor="size-sm">Small</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-auto">
        <Switch id="size-default" defaultChecked />
        <FieldLabel htmlFor="size-default">Default</FieldLabel>
      </Field>
      <Field orientation="horizontal" className="w-auto">
        <Switch id="size-lg" size="lg" defaultChecked />
        <FieldLabel htmlFor="size-lg">Large</FieldLabel>
      </Field>
    </div>
  );
}
