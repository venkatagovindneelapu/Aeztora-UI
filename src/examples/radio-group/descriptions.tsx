import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const choices = [
  { value: "all", label: "Everything", text: "Every comment, reply and status change." },
  { value: "mentions", label: "Mentions only", text: "When someone writes your name." },
  { value: "none", label: "Nothing", text: "You can still read it all in your inbox." },
];

export default function RadioGroupDescriptions() {
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend variant="label" className="mb-3">Notify me about</FieldLegend>
      <RadioGroup defaultValue="mentions" className="gap-4">
        {choices.map((choice) => (
          <Field key={choice.value} orientation="horizontal">
            <RadioGroupItem value={choice.value} id={`notify-${choice.value}`} />
            <FieldContent>
              <FieldLabel htmlFor={`notify-${choice.value}`}>{choice.label}</FieldLabel>
              <FieldDescription>{choice.text}</FieldDescription>
            </FieldContent>
          </Field>
        ))}
      </RadioGroup>
    </FieldSet>
  );
}
