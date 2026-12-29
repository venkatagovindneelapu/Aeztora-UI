import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";

export default function SheetScroll() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Add customer</SheetTrigger>
      <SheetContent size="lg">
        <SheetHeader>
          <SheetTitle>Add customer</SheetTitle>
          <SheetDescription>Only the name is needed. Fill in the rest later.</SheetDescription>
        </SheetHeader>
        <SheetBody>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="customer-name">Name</FieldLabel>
              <Input id="customer-name" placeholder="Bakkerij De Molen" />
            </Field>
            <Field>
              <FieldLabel htmlFor="customer-email">Invoice email</FieldLabel>
              <Input id="customer-email" type="email" placeholder="invoices@demolen.nl" />
              <FieldDescription>Invoices and reminders go to this address.</FieldDescription>
            </Field>
            <FieldSet>
              <FieldLegend variant="label">Address</FieldLegend>
              <FieldGroup className="gap-3">
                <Input aria-label="Street and number" placeholder="Street and number" />
                <div className="grid grid-cols-[8rem_1fr] gap-3">
                  <Input aria-label="Postcode" placeholder="Postcode" />
                  <Input aria-label="City" placeholder="City" />
                </div>
                <Input aria-label="Country" placeholder="Country" />
              </FieldGroup>
            </FieldSet>
            <Field>
              <FieldLabel htmlFor="customer-vat">VAT number</FieldLabel>
              <Input id="customer-vat" placeholder="NL001234567B01" />
            </Field>
            <Field>
              <FieldLabel htmlFor="customer-notes">Notes</FieldLabel>
              <Textarea id="customer-notes" className="min-h-24" placeholder="Deliver before 7 in the morning" />
            </Field>
          </FieldGroup>
        </SheetBody>
        <SheetFooter className="flex-row justify-end">
          <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
          <SheetClose render={<Button />}>Add customer</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
