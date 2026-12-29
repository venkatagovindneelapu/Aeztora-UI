import { LogoCloud, LogoCloudItem, LogoCloudList, LogoCloudTitle, LogoCloudWordmark } from "@/components/ui/logo-cloud";

export default function LogoCloudDemo() {
  return (
    <LogoCloud layout="grid">
      <LogoCloudTitle>
        Shops that run on Tidewater
        <span className="font-mono text-xs tabular-nums">2,314</span>
      </LogoCloudTitle>
      <LogoCloudList ticks>
        <LogoCloudItem><LogoCloudWordmark shape="ring">Norrvik</LogoCloudWordmark></LogoCloudItem>
        <LogoCloudItem><LogoCloudWordmark className="font-mono text-sm tracking-widest uppercase">Saltbox</LogoCloudWordmark></LogoCloudItem>
        <LogoCloudItem><LogoCloudWordmark shape="pinwheel">Fernhollow</LogoCloudWordmark></LogoCloudItem>
        <LogoCloudItem><LogoCloudWordmark shape="stripes" className="italic">Ostra Rail</LogoCloudWordmark></LogoCloudItem>
        <LogoCloudItem><LogoCloudWordmark shape="steps">Quillon</LogoCloudWordmark></LogoCloudItem>
        <LogoCloudItem><LogoCloudWordmark shape="orbit" className="font-medium">marrow</LogoCloudWordmark></LogoCloudItem>
        <LogoCloudItem><LogoCloudWordmark className="text-lg tracking-tighter">Kiln&amp;Co</LogoCloudWordmark></LogoCloudItem>
        <LogoCloudItem><LogoCloudWordmark shape="fold">Brightwick</LogoCloudWordmark></LogoCloudItem>
      </LogoCloudList>
    </LogoCloud>
  );
}
