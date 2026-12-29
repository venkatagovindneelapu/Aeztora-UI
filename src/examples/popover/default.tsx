import { ScalingIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        <ScalingIcon data-icon="inline-start" />
        Resize
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Resize picture</PopoverTitle>
          <PopoverDescription>The original is 2400 by 1600 pixels.</PopoverDescription>
        </PopoverHeader>
        <FieldGroup className="grid grid-cols-2 gap-3">
          {["Width", "Height"].map((label, index) => (
            <Field key={label}>
              <FieldLabel htmlFor={`resize-${label}`}>{label}</FieldLabel>
              <InputGroup>
                <InputGroupInput id={`resize-${label}`} inputMode="numeric" defaultValue={index ? 800 : 1200} />
                <InputGroupAddon align="inline-end">px</InputGroupAddon>
              </InputGroup>
            </Field>
          ))}
        </FieldGroup>
        <PopoverClose render={<Button className="w-full" />}>Resize</PopoverClose>
      </PopoverContent>
    </Popover>
  );
}
