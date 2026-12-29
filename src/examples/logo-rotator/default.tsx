import { LogoCloudWordmark } from "@/components/ui/logo-cloud";
import { LogoRotator } from "@/components/ui/logo-rotator";

// Made-up names and simple marks. Put your own logo files in their place.
const customers = [
  { name: "Halyard", shape: "fold" },
  { name: "Brindle", shape: "blocks" },
  { name: "Oxbow", shape: "ring" },
  { name: "Sevenoak", shape: "steps" },
  { name: "Lumen & Co", shape: "orbit" },
  { name: "Marrow", shape: "split" },
  { name: "Foxglove", shape: "pinwheel" },
  { name: "Railhead", shape: "stripes" },
  { name: "Undertow", shape: "split" },
  { name: "Kestrel", shape: "fold" },
  { name: "Copperline", shape: "stripes" },
  { name: "Wickham", shape: "blocks" },
  { name: "Juno Dairy", shape: "orbit" },
] as const;

export default function LogoRotatorDemo() {
  return (
    <div className="w-full max-w-lg">
      <p className="mb-4 text-lg font-medium tracking-tight text-balance">Thirteen teams moved their week here this spring.</p>
      <LogoRotator>
        {customers.map((customer) => (
          <LogoCloudWordmark key={customer.name} shape={customer.shape} className="text-sm sm:text-base">
            {customer.name}
          </LogoCloudWordmark>
        ))}
      </LogoRotator>
    </div>
  );
}
