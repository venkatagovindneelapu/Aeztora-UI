import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

const months = ["January", "February", "March", "April", "May", "June"];

export default function NativeSelectForm() {
  return (
    <FieldGroup className="max-w-72">
      <Field>
        <FieldLabel htmlFor="expiry-month">Expiry month</FieldLabel>
        <NativeSelect id="expiry-month" name="month" autoComplete="cc-exp-month" defaultValue="March">
          {months.map((month) => (
            <NativeSelectOption key={month}>{month}</NativeSelectOption>
          ))}
        </NativeSelect>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="expiry-year">Expiry year</FieldLabel>
        <NativeSelect id="expiry-year" name="year" autoComplete="cc-exp-year" defaultValue="" aria-invalid>
          <NativeSelectOption value="">Choose a year</NativeSelectOption>
          <NativeSelectOption>2027</NativeSelectOption>
          <NativeSelectOption>2028</NativeSelectOption>
          <NativeSelectOption>2029</NativeSelectOption>
        </NativeSelect>
        <FieldError>Choose the year printed on your card.</FieldError>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="currency">Currency</FieldLabel>
        <NativeSelect id="currency" name="currency" disabled>
          <NativeSelectOption>Euro</NativeSelectOption>
        </NativeSelect>
      </Field>
    </FieldGroup>
  );
}
