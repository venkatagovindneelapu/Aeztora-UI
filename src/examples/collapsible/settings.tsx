import { ChevronRightIcon } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function CollapsibleSettings() {
  return (
    <form className="flex w-full max-w-sm flex-col gap-4">
      <Field>
        <FieldLabel htmlFor="feed-url">Address of the feed</FieldLabel>
        <Input id="feed-url" type="url" placeholder="https://example.com/feed.xml" />
      </Field>
      <Collapsible defaultOpen>
        <CollapsibleTrigger className="group flex items-center gap-1.5 rounded-sm text-sm font-medium outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
          <ChevronRightIcon className="size-4 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-90 motion-reduce:transition-none" />
          More options
        </CollapsibleTrigger>
        <CollapsibleContent>
          <FieldGroup className="mt-3 ml-2 w-auto border-l pl-4">
            <Field>
              <FieldLabel htmlFor="feed-every">Check every</FieldLabel>
              <Input id="feed-every" defaultValue="30 minutes" />
              <FieldDescription>Shorter than 5 minutes may get you blocked.</FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="feed-keep">Keep posts for</FieldLabel>
              <Input id="feed-keep" defaultValue="90 days" />
            </Field>
          </FieldGroup>
        </CollapsibleContent>
      </Collapsible>
    </form>
  );
}
