import { LogoCloud, LogoCloudItem, LogoCloudList, LogoCloudWordmark } from "@/components/ui/logo-cloud";

export default function LogoCloudStories() {
  return (
    <LogoCloud layout="grid">
      <LogoCloudList columns={3}>
        <LogoCloudItem href="#norrvik" note="4 hours saved a day"><LogoCloudWordmark shape="ring">Norrvik</LogoCloudWordmark></LogoCloudItem>
        <LogoCloudItem href="#fernhollow" note="3 warehouses, 1 view"><LogoCloudWordmark shape="pinwheel">Fernhollow</LogoCloudWordmark></LogoCloudItem>
        <LogoCloudItem href="#quillon" note="Live in one afternoon"><LogoCloudWordmark shape="steps">Quillon</LogoCloudWordmark></LogoCloudItem>
        <LogoCloudItem href="#ostra-rail" note="No order lost"><LogoCloudWordmark shape="stripes" className="italic">Ostra Rail</LogoCloudWordmark></LogoCloudItem>
        <LogoCloudItem href="#brightwick" note="Sold out by Thursday"><LogoCloudWordmark shape="fold">Brightwick</LogoCloudWordmark></LogoCloudItem>
        <LogoCloudItem href="#stories"><span className="text-sm font-medium">All 48 stories</span></LogoCloudItem>
      </LogoCloudList>
    </LogoCloud>
  );
}
