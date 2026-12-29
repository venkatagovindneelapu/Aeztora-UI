import { Field, FieldError, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function RadioGroupStates() {
  return (
    <div className="flex flex-wrap gap-x-16 gap-y-8">
      <FieldSet>
        <FieldLegend variant="label" className="mb-3">Shirt size</FieldLegend>
        <RadioGroup className="gap-3">
          {["Small", "Medium", "Large"].map((size) => (
            <Field key={size} orientation="horizontal" data-invalid>
              <RadioGroupItem value={size} id={`shirt-${size}`} aria-invalid />
              <FieldLabel htmlFor={`shirt-${size}`} className="font-normal">
                {size}
              </FieldLabel>
            </Field>
          ))}
        </RadioGroup>
        <FieldError>Choose a size.</FieldError>
      </FieldSet>
      <FieldSet>
        <FieldLegend variant="label" className="mb-3">Plan</FieldLegend>
        <RadioGroup defaultValue="Team" disabled className="gap-3">
          {["Solo", "Team", "Company"].map((plan) => (
            <Field key={plan} orientation="horizontal" data-disabled>
              <RadioGroupItem value={plan} id={`plan-${plan}`} />
              <FieldLabel htmlFor={`plan-${plan}`} className="font-normal">
                {plan}
              </FieldLabel>
            </Field>
          ))}
        </RadioGroup>
      </FieldSet>
    </div>
  );
}
