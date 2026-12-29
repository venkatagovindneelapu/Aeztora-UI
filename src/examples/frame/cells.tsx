import { GaugeIcon, KeyRoundIcon, LayersIcon, WifiOffIcon } from "lucide-react";
import { Frame } from "@/components/ui/frame";

const features = [
  { icon: GaugeIcon, title: "Fast on old laptops", text: "Lists of 50,000 rows scroll without a stutter." },
  { icon: WifiOffIcon, title: "Works offline", text: "Edits wait on your device and sync when you are back." },
  { icon: KeyRoundIcon, title: "Your own keys", text: "Files are encrypted before they leave the browser." },
  { icon: LayersIcon, title: "Every version kept", text: "Go back to any save from the last ninety days." },
];

export default function FrameCells() {
  return (
    <div className="grid w-full max-w-xl pt-px pl-px sm:grid-cols-2">
      {features.map((feature) => (
        <Frame key={feature.title} className="-mt-px -ml-px p-5 text-sm">
          <feature.icon className="size-4 text-muted-foreground" />
          <h3 className="mt-3 font-medium">{feature.title}</h3>
          <p className="mt-1 text-pretty text-muted-foreground">{feature.text}</p>
        </Frame>
      ))}
    </div>
  );
}
