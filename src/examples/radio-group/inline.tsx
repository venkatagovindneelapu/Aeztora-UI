import { Field, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const answers = ["Yes", "No", "Not sure yet"];

export default function RadioGroupInline() {
  return (
    <FieldSet>
      <FieldLegend variant="label" className="mb-3">Will you bring a guest?</FieldLegend>
      <RadioGroup defaultValue="Yes" className="flex flex-wrap gap-x-5 gap-y-3">
        {answers.map((answer) => (
          <Field key={answer} orientation="horizontal" className="w-auto">
            <RadioGroupItem value={answer} id={answer} />
            <FieldLabel htmlFor={answer} className="font-normal">
              {answer}
            </FieldLabel>
          </Field>
        ))}
      </RadioGroup>
    </FieldSet>
  );
}
