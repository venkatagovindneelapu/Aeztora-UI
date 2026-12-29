import { FoldColumn, FoldColumns, FoldLink } from "@/components/ui/fold-columns";

export default function FoldColumnsSingle() {
  return (
    <FoldColumns single defaultOpen={["Orders"]} className="max-w-sm">
      <FoldColumn title="Orders" hint="Delivery, returns, invoices">
        <FoldLink href="#track">Track a parcel</FoldLink>
        <FoldLink href="#returns">Return something</FoldLink>
        <FoldLink href="#invoices">Invoices</FoldLink>
      </FoldColumn>
      <FoldColumn title="Coffee" hint="Beans, subscriptions, gifts">
        <FoldLink href="#beans">All beans</FoldLink>
        <FoldLink href="#subscription">Subscription</FoldLink>
        <FoldLink href="#gifts" badge="From $18">Gifts</FoldLink>
      </FoldColumn>
      <FoldColumn title="Cafes" hint="Leith, Ghent, Porto">
        <FoldLink href="#leith">Leith</FoldLink>
        <FoldLink href="#ghent">Ghent</FoldLink>
        <FoldLink href="#porto">Porto</FoldLink>
      </FoldColumn>
    </FoldColumns>
  );
}
