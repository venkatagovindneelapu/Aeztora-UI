import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const filters = [
  { name: "Size", options: ["Small", "Medium", "Large"], on: ["Medium"] },
  { name: "Fabric", options: ["Linen", "Cotton", "Wool"], on: ["Linen", "Cotton"] },
  { name: "Fit", options: ["Regular", "Relaxed"], on: [] as string[] },
];

export default function AccordionMultiple() {
  return (
    <Accordion multiple defaultValue={["Size", "Fabric"]} className="max-w-56">
      {filters.map((filter) => (
        <AccordionItem key={filter.name} value={filter.name}>
          <AccordionTrigger className="hover:no-underline">
            {filter.name}
            {filter.on.length ? (
              <span className="-ml-1.5 font-normal text-muted-foreground tabular-nums">{filter.on.length}</span>
            ) : null}
          </AccordionTrigger>
          <AccordionContent className="flex flex-col gap-2.5 px-px pt-1 pb-4">
            {filter.options.map((option) => (
              <Label key={option} className="font-normal">
                <Checkbox defaultChecked={filter.on.includes(option)} />
                {option}
              </Label>
            ))}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
