import { PressClipping } from "@/components/ui/press-clipping";

// Made-up papers.
export default function PressClippingRowDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-wrap items-start gap-5">
      <PressClipping paper="Kiln" masthead="caps" date="Design quarterly, issue 38" byline="Rosa Venn" className="flex-[1_1_14rem] sm:-rotate-1">
        A lamp with no opinion about you.
      </PressClipping>
      <PressClipping
        paper="Evening Ledger"
        masthead="italic"
        date="Home, March 2"
        byline="P. Aldous"
        before="My aunt has refused every lamp since 1988."
        after="She has asked me not to print her address."
        className="flex-[1_1_14rem] sm:mt-6 sm:rotate-1"
      >
        She kept this one, and hid the box.
      </PressClipping>
    </div>
  );
}
