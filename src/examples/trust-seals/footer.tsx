import { LeafIcon, ShieldCheckIcon } from "lucide-react";
import { TrustSeal, TrustSeals } from "@/components/ui/trust-seals";

// Sample seals. Only show what was really checked.
export default function TrustSealsFooterDemo() {
  return (
    <footer className="flex w-full max-w-xl flex-col gap-5 border-t pt-5 text-sm">
      <TrustSeals size="sm">
        <TrustSeal icon={<ShieldCheckIcon />} title="Safe payment" note="Checked in May" petals={20} facts={[{ label: "Checked by", value: "Ferris Audit" }]}>
          Card numbers go straight to the bank. We never see or store them.
        </TrustSeal>
        <TrustSeal icon={<LeafIcon />} title="Wood from Sweden" note="Lot 1182" petals={12} facts={[{ label: "Forest", value: "Dalarna, block 7" }]}>
          Each board has a lot number, so you can see where the tree stood.
        </TrustSeal>
      </TrustSeals>
      <p className="text-muted-foreground">Hult & Barn, furniture makers since 1974</p>
    </footer>
  );
}
