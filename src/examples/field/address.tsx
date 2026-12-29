import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function FieldAddress() {
  return (
    <FieldGroup className="max-w-sm">
      <FieldSet>
        <FieldLegend>Delivery address</FieldLegend>
        <FieldDescription>We ship within two working days.</FieldDescription>
        <FieldGroup className="gap-4">
          <Field>
            <FieldLabel htmlFor="street">Street and number</FieldLabel>
            <Input id="street" autoComplete="street-address" placeholder="14 Quay Street" />
          </Field>
          <div className="grid grid-cols-[1fr_7rem] gap-3">
            <Field>
              <FieldLabel htmlFor="city">City</FieldLabel>
              <Input id="city" autoComplete="address-level2" placeholder="Bristol" />
            </Field>
            <Field>
              <FieldLabel htmlFor="postcode">Postcode</FieldLabel>
              <Input id="postcode" autoComplete="postal-code" placeholder="BS1 4QA" />
            </Field>
          </div>
        </FieldGroup>
      </FieldSet>
      <FieldSeparator>Billing</FieldSeparator>
      <Field orientation="horizontal">
        <Checkbox id="same-address" defaultChecked />
        <FieldLabel htmlFor="same-address" className="font-normal">
          Use the delivery address for billing
        </FieldLabel>
      </Field>
    </FieldGroup>
  );
}
