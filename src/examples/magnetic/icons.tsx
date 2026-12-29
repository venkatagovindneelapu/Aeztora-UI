import { AtSignIcon, CameraIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";

const ways = [
  { label: "Write to us", icon: AtSignIcon },
  { label: "Call the studio", icon: PhoneIcon },
  { label: "See our photos", icon: CameraIcon },
  { label: "Find the door", icon: MapPinIcon },
];

export default function MagneticIcons() {
  return (
    <ul className="flex gap-3">
      {ways.map((way) => (
        <li key={way.label}>
          <Magnetic reach={8} strength={0.35}>
            <a href="#magnetic" aria-label={way.label} title={way.label} className={buttonVariants({ variant: "outline", size: "icon", className: "size-12" })}>
              <way.icon aria-hidden className="size-5" />
            </a>
          </Magnetic>
        </li>
      ))}
    </ul>
  );
}
