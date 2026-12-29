import { LegalCookies, LegalLink, LegalRow } from "@/components/ui/legal-row";

export default function LegalRowDemo() {
  return (
    <div className="w-full max-w-3xl">
      <p className="pb-6 font-heading text-3xl font-semibold tracking-tight text-balance">Slow furniture, made in Aarhus.</p>
      <LegalRow owner="Halden & Rye" since={2011} year={2026} className="border-t pt-3">
        <LegalLink href="#privacy">Privacy</LegalLink>
        <LegalLink href="#terms">Terms of sale</LegalLink>
        <LegalLink href="#returns">Returns</LegalLink>
        <LegalLink href="#imprint">Imprint</LegalLink>
        <LegalCookies
          defaultValue={["statistics"]}
          kinds={[
            { id: "needed", name: "Needed", note: "Your cart and your sign-in", required: true },
            { id: "statistics", name: "Statistics", note: "Which pages people read" },
            { id: "video", name: "Video", note: "Films from another site" },
          ]}
        />
      </LegalRow>
    </div>
  );
}
