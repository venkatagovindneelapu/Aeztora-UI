import { LogoCloud, LogoCloudItem, LogoCloudList, LogoCloudTitle, LogoCloudWordmark } from "@/components/ui/logo-cloud";

export default function LogoCloudRow() {
  return (
    <LogoCloud>
      <LogoCloudTitle>
        <span className="font-medium text-foreground">2,314 shops</span> packed their orders with us last week
      </LogoCloudTitle>
      <LogoCloudList>
        <LogoCloudItem><LogoCloudWordmark shape="ring">Norrvik</LogoCloudWordmark></LogoCloudItem>
        <LogoCloudItem><LogoCloudWordmark shape="stripes" className="italic">Ostra Rail</LogoCloudWordmark></LogoCloudItem>
        <LogoCloudItem><LogoCloudWordmark className="font-mono text-sm tracking-widest uppercase">Saltbox</LogoCloudWordmark></LogoCloudItem>
        <LogoCloudItem><LogoCloudWordmark shape="blocks">Quillon</LogoCloudWordmark></LogoCloudItem>
        <LogoCloudItem><LogoCloudWordmark shape="fold">Brightwick</LogoCloudWordmark></LogoCloudItem>
      </LogoCloudList>
    </LogoCloud>
  );
}
