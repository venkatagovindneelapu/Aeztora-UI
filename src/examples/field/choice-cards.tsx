import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const plans = [
  { id: "daily", title: "Every day", detail: "A short summary at 8:00 in the morning." },
  { id: "weekly", title: "Once a week", detail: "Everything from the week, on Monday." },
  { id: "never", title: "Only when mentioned", detail: "Nothing arrives unless someone needs you." },
];

export default function FieldChoiceCards() {
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend variant="label">Email digest</FieldLegend>
      <RadioGroup defaultValue="weekly">
        {plans.map((plan) => (
          <FieldLabel key={plan.id} htmlFor={`digest-${plan.id}`}>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldTitle>{plan.title}</FieldTitle>
                <FieldDescription>{plan.detail}</FieldDescription>
              </FieldContent>
              <RadioGroupItem value={plan.id} id={`digest-${plan.id}`} />
            </Field>
          </FieldLabel>
        ))}
      </RadioGroup>
    </FieldSet>
  );
}
