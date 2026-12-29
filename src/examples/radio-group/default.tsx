import { Field, FieldLabel } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const densities = ["Comfortable", "Default", "Compact"];

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="Default" aria-label="Row height" className="w-fit gap-3">
      {densities.map((density) => (
        <Field key={density} orientation="horizontal">
          <RadioGroupItem value={density} id={density} />
          <FieldLabel htmlFor={density} className="font-normal">
            {density}
          </FieldLabel>
        </Field>
      ))}
    </RadioGroup>
  );
}
