import { ListFilterIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const statuses = ["Paid", "Packed", "On its way", "Returned"];

export default function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        <ListFilterIcon data-icon="inline-start" />
        Filter orders
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Filter orders</SheetTitle>
          <SheetDescription>Show only what you need to work on.</SheetDescription>
        </SheetHeader>
        <FieldGroup className="px-4">
          <FieldSet>
            <FieldLegend variant="label">Status</FieldLegend>
            <FieldGroup data-slot="checkbox-group">
              {statuses.map((status, index) => (
                <Field key={status} orientation="horizontal">
                  <Checkbox id={`order-status-${index}`} defaultChecked={index < 2} />
                  <FieldLabel htmlFor={`order-status-${index}`} className="font-normal">
                    {status}
                  </FieldLabel>
                </Field>
              ))}
            </FieldGroup>
          </FieldSet>
          <Field>
            <FieldLabel htmlFor="order-total">Smallest total</FieldLabel>
            <Input id="order-total" type="number" min={0} placeholder="Any amount" />
          </Field>
        </FieldGroup>
        <SheetFooter>
          <SheetClose render={<Button />}>Show 24 orders</SheetClose>
          <SheetClose render={<Button variant="outline" />}>Clear filters</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
