import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field";

export default function CheckboxDemo() {
  return (
    <Field orientation="horizontal" className="max-w-sm">
      <Checkbox id="receipts" defaultChecked />
      <FieldContent>
        <FieldLabel htmlFor="receipts">Email me receipts</FieldLabel>
        <FieldDescription>Sent to the billing address after every payment.</FieldDescription>
      </FieldContent>
    </Field>
  );
}
