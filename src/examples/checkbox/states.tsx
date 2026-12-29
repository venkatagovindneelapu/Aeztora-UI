import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";

export default function CheckboxStates() {
  return (
    <div className="grid grid-cols-2 gap-x-10 gap-y-3">
      <Field orientation="horizontal">
        <Checkbox id="off" />
        <FieldLabel htmlFor="off">Off</FieldLabel>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <Checkbox id="off-disabled" disabled />
        <FieldLabel htmlFor="off-disabled">Off, disabled</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="on" defaultChecked />
        <FieldLabel htmlFor="on">On</FieldLabel>
      </Field>
      <Field orientation="horizontal" data-disabled>
        <Checkbox id="on-disabled" defaultChecked disabled />
        <FieldLabel htmlFor="on-disabled">On, disabled</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="mixed" indeterminate />
        <FieldLabel htmlFor="mixed">Mixed</FieldLabel>
      </Field>
      <Field orientation="horizontal" data-invalid>
        <Checkbox id="invalid" aria-invalid />
        <FieldLabel htmlFor="invalid">Needs attention</FieldLabel>
      </Field>
    </div>
  );
}
